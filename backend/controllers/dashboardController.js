import Customer from '../models/Customer.js';
import Shipment from '../models/Shipment.js';
import Warehouse from '../models/Warehouse.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const customerDashboard = asyncHandler(async (req, res) => {
  const shipments = await Shipment.find({ customerId: req.user._id });
  res.json({
    welcome: `Welcome back, ${req.user.name}`,
    totalOrders: shipments.length,
    inTransit: shipments.filter((s) => s.status === 'In Transit').length,
    delivered: shipments.filter((s) => s.status === 'Delivered').length,
    pending: shipments.filter((s) => ['Pending', 'Warehouse', 'Packed'].includes(s.status)).length,
    totalCashback: req.user.totalCashback,
    rewardPoints: req.user.rewardPoints,
    recentShipments: shipments.slice(0, 5)
  });
});

export const adminDashboard = asyncHandler(async (req, res) => {
  const [customers, warehouses, shipments] = await Promise.all([
    Customer.find(),
    Warehouse.find(),
    Shipment.find().populate('customerId', 'name email').populate('warehouseId')
  ]);
  res.json({
    customers: customers.length,
    warehouses: warehouses.length,
    shipments: shipments.length,
    delivered: shipments.filter((s) => s.status === 'Delivered').length,
    inTransit: shipments.filter((s) => s.status === 'In Transit').length,
    totalCashback: shipments.reduce((sum, s) => sum + s.cashback, 0),
    recentShipments: shipments.slice(0, 8),
    analytics: [
      { label: 'Warehouse', value: shipments.filter((s) => s.status === 'Warehouse').length },
      { label: 'Packed', value: shipments.filter((s) => s.status === 'Packed').length },
      { label: 'In Transit', value: shipments.filter((s) => s.status === 'In Transit').length },
      { label: 'Delivered', value: shipments.filter((s) => s.status === 'Delivered').length }
    ]
  });
});
