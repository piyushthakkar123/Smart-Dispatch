import Customer from '../models/Customer.js';
import Shipment from '../models/Shipment.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const customerCashback = asyncHandler(async (req, res) => {
  const history = await Shipment.find({ customerId: req.user._id, cashback: { $gt: 0 } }).sort({ updatedAt: -1 });
  res.json({ totalCashback: req.user.totalCashback, rewardPoints: req.user.rewardPoints, history });
});

export const adminCashback = asyncHandler(async (req, res) => {
  res.json(await Shipment.find({ cashback: { $gt: 0 } }).populate('customerId', 'name email').sort({ updatedAt: -1 }));
});

export const updateCashback = asyncHandler(async (req, res) => {
  const shipment = await Shipment.findById(req.params.id);
  if (!shipment) return res.status(404).json({ message: 'Shipment not found' });
  if (req.body.transportationSaving !== undefined) shipment.transportationSaving = req.body.transportationSaving;
  if (req.body.cashbackStatus) shipment.cashbackStatus = req.body.cashbackStatus;
  await shipment.save();
  if (shipment.cashbackStatus === 'Approved') {
    await Customer.findByIdAndUpdate(shipment.customerId, {
      $inc: { totalCashback: shipment.cashback, rewardPoints: shipment.cashback / 10 }
    });
  }
  res.json(shipment);
});
