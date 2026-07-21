import bcrypt from 'bcryptjs';
import Customer from '../models/Customer.js';
import Shipment from '../models/Shipment.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getProfile = asyncHandler(async (req, res) => {
  res.json(req.user);
});

export const updateProfile = asyncHandler(async (req, res) => {
  const { name, phone, address, email } = req.body;
  const customer = await Customer.findById(req.user._id);
  if (email && email !== customer.email) {
    const exists = await Customer.findOne({ email });
    if (exists) return res.status(409).json({ message: 'Email already in use' });
    customer.email = email;
  }
  customer.name = name ?? customer.name;
  customer.phone = phone ?? customer.phone;
  customer.address = address ?? customer.address;
  await customer.save();
  res.json(customer);
});

export const changePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  const customer = await Customer.findById(req.user._id).select('+password');
  if (!currentPassword || !newPassword) return res.status(400).json({ message: 'Both passwords are required' });
  if (!(await bcrypt.compare(currentPassword, customer.password))) {
    return res.status(401).json({ message: 'Current password is incorrect' });
  }
  customer.password = newPassword;
  await customer.save();
  res.json({ message: 'Password changed successfully' });
});

export const listCustomers = asyncHandler(async (req, res) => {
  const q = req.query.search || '';
  const filter = q
    ? { $or: [{ name: new RegExp(q, 'i') }, { email: new RegExp(q, 'i') }, { phone: new RegExp(q, 'i') }] }
    : {};
  res.json(await Customer.find(filter).sort({ createdAt: -1 }));
});

export const updateCustomer = asyncHandler(async (req, res) => {
  const customer = await Customer.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!customer) return res.status(404).json({ message: 'Customer not found' });
  res.json(customer);
});

export const deleteCustomer = asyncHandler(async (req, res) => {
  const customer = await Customer.findByIdAndDelete(req.params.id);
  if (!customer) return res.status(404).json({ message: 'Customer not found' });
  await Shipment.deleteMany({ customerId: customer._id });
  res.json({ message: 'Customer and related shipments deleted' });
});

export const getCustomerOrders = asyncHandler(async (req, res) => {
  res.json(await Shipment.find({ customerId: req.params.id }).populate('warehouseId').sort({ createdAt: -1 }));
});
