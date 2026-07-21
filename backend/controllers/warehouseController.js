import Warehouse from '../models/Warehouse.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const listWarehouses = asyncHandler(async (req, res) => {
  const q = req.query.search || '';
  const filter = q ? { $or: [{ warehouseName: new RegExp(q, 'i') }, { city: new RegExp(q, 'i') }] } : {};
  res.json(await Warehouse.find(filter).sort({ createdAt: -1 }));
});

export const getWarehouse = asyncHandler(async (req, res) => {
  const warehouse = await Warehouse.findById(req.params.id);
  if (!warehouse) return res.status(404).json({ message: 'Warehouse not found' });
  res.json(warehouse);
});

export const createWarehouse = asyncHandler(async (req, res) => {
  res.status(201).json(await Warehouse.create(req.body));
});

export const updateWarehouse = asyncHandler(async (req, res) => {
  const warehouse = await Warehouse.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!warehouse) return res.status(404).json({ message: 'Warehouse not found' });
  res.json(warehouse);
});

export const deleteWarehouse = asyncHandler(async (req, res) => {
  const warehouse = await Warehouse.findByIdAndDelete(req.params.id);
  if (!warehouse) return res.status(404).json({ message: 'Warehouse not found' });
  res.json({ message: 'Warehouse deleted' });
});
