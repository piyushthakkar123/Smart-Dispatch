import jwt from 'jsonwebtoken';
import Admin from '../models/Admin.js';
import Customer from '../models/Customer.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const readToken = (req) => {
  const header = req.headers.authorization || '';
  return header.startsWith('Bearer ') ? header.split(' ')[1] : null;
};

export const protectCustomer = asyncHandler(async (req, res, next) => {
  const token = readToken(req);
  if (!token) return res.status(401).json({ message: 'Not authorized' });
  let decoded;
  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET);
  } catch (error) {
    return res.status(401).json({ message: 'Session expired. Please login again.' });
  }
  if (decoded.role !== 'customer') return res.status(403).json({ message: 'Customer access required' });
  const user = await Customer.findById(decoded.id);
  if (!user) return res.status(401).json({ message: 'Customer not found' });
  req.user = user;
  next();
});

export const protectAdmin = asyncHandler(async (req, res, next) => {
  const token = readToken(req);
  if (!token) return res.status(401).json({ message: 'Not authorized' });
  let decoded;
  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET);
  } catch (error) {
    return res.status(401).json({ message: 'Session expired. Please login again.' });
  }
  if (decoded.role !== 'admin') return res.status(403).json({ message: 'Admin access required' });
  const admin = await Admin.findById(decoded.id);
  if (!admin) return res.status(401).json({ message: 'Admin not found' });
  req.user = admin;
  next();
});
