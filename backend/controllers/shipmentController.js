import Customer from '../models/Customer.js';
import Shipment from '../models/Shipment.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { locationForStatus, nextStatus } from '../utils/timeline.js';

const populateShipment = (query) => query.populate('customerId', 'name email phone').populate('warehouseId');

const addTimelineEntry = (shipment, status, location, note = '') => {
  shipment.timeline.push({ status, location, note, timestamp: new Date() });
};

export const autoAdvanceShipments = asyncHandler(async (req, res) => {
  const shipments = await Shipment.find({ customerId: req.user._id, status: { $nin: ['Delivered'] } });
  const updated = [];
  for (const shipment of shipments) {
    const created = new Date(shipment.createdAt).getTime();
    const hours = Math.floor((Date.now() - created) / 3600000);
    const targetIndex = Math.min(Math.floor(hours / 6), 4);
    const targetStatus = ['Warehouse', 'Packed', 'In Transit', 'Out For Delivery', 'Delivered'][targetIndex];
    if (targetStatus && targetStatus !== shipment.status) {
      shipment.status = targetStatus;
      shipment.currentLocation = locationForStatus(targetStatus, shipment.destination);
      if (targetStatus === 'Delivered') shipment.deliveryDate = new Date();
      addTimelineEntry(shipment, targetStatus, shipment.currentLocation, 'Automatic status update');
      await shipment.save();
      updated.push(shipment);
    }
  }
  res.json({ updated: updated.length });
});

export const listShipments = asyncHandler(async (req, res) => {
  const filter = req.user.role === 'admin' ? {} : { customerId: req.user._id };
  if (req.query.status) filter.status = req.query.status;
  if (req.query.search) {
    filter.$or = [
      { trackingId: new RegExp(req.query.search, 'i') },
      { source: new RegExp(req.query.search, 'i') },
      { destination: new RegExp(req.query.search, 'i') }
    ];
  }
  res.json(await populateShipment(Shipment.find(filter)).sort({ createdAt: -1 }));
});

export const getShipment = asyncHandler(async (req, res) => {
  const filter = { _id: req.params.id };
  if (req.user.role !== 'admin') filter.customerId = req.user._id;
  const shipment = await populateShipment(Shipment.findOne(filter));
  if (!shipment) return res.status(404).json({ message: 'Shipment not found' });
  res.json(shipment);
});

export const createShipment = asyncHandler(async (req, res) => {
  const payload = {
    ...req.body,
    trackingId: req.body.trackingId || `SD-${Date.now()}`
  };
  payload.currentLocation = payload.currentLocation || locationForStatus(payload.status || 'Warehouse', payload.destination);
  const shipment = new Shipment(payload);
  addTimelineEntry(shipment, shipment.status, shipment.currentLocation, 'Shipment created');
  await shipment.save();
  res.status(201).json(await populateShipment(Shipment.findById(shipment._id)));
});

export const updateShipment = asyncHandler(async (req, res) => {
  const shipment = await Shipment.findById(req.params.id);
  if (!shipment) return res.status(404).json({ message: 'Shipment not found' });
  const previousStatus = shipment.status;
  Object.assign(shipment, req.body);
  if (req.body.status && req.body.status !== previousStatus) {
    shipment.currentLocation = req.body.currentLocation || locationForStatus(req.body.status, shipment.destination);
    if (req.body.status === 'Delivered') shipment.deliveryDate = new Date();
    addTimelineEntry(shipment, req.body.status, shipment.currentLocation, 'Status updated by admin');
  }
  await shipment.save();
  res.json(await populateShipment(Shipment.findById(shipment._id)));
});

export const deleteShipment = asyncHandler(async (req, res) => {
  const shipment = await Shipment.findByIdAndDelete(req.params.id);
  if (!shipment) return res.status(404).json({ message: 'Shipment not found' });
  res.json({ message: 'Shipment deleted' });
});

export const combineDeliveries = asyncHandler(async (req, res) => {
  const shipments = await Shipment.find({
    customerId: req.user._id,
    status: { $in: ['Pending', 'Warehouse', 'Packed'] }
  });
  if (shipments.length < 2) return res.status(400).json({ message: 'At least two pending shipments are required' });
  let earned = 0;
  for (const shipment of shipments) {
    shipment.combineDelivery = true;
    shipment.transportationSaving = shipment.transportationSaving || 500;
    shipment.cashbackStatus = 'Approved';
    shipment.status = nextStatus(shipment.status);
    shipment.currentLocation = locationForStatus(shipment.status, shipment.destination);
    addTimelineEntry(shipment, shipment.status, shipment.currentLocation, 'Combined delivery enabled');
    await shipment.save();
    earned += shipment.cashback;
  }
  await Customer.findByIdAndUpdate(req.user._id, {
    $inc: { totalCashback: earned, rewardPoints: earned / 10 }
  });
  res.json({ message: 'Deliveries combined', cashbackEarned: earned, count: shipments.length });
});
