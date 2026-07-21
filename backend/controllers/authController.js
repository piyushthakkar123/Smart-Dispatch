import Admin from '../models/Admin.js';
import Customer from '../models/Customer.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { generateToken } from '../utils/generateToken.js';

const authResponse = (user) => ({
  id: user._id,
  name: user.name || user.username,
  email: user.email,
  role: user.role,
  token: generateToken({ id: user._id, role: user.role })
});

export const registerCustomer = asyncHandler(async (req, res) => {
  const { name, email, password, phone, address } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ message: 'Name, email and password are required' });
  }
  const exists = await Customer.findOne({ email });
  if (exists) return res.status(409).json({ message: 'Email already registered' });
  const customer = await Customer.create({ name, email, password, phone, address });
  res.status(201).json(authResponse(customer));
});

export const loginCustomer = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const customer = await Customer.findOne({ email }).select('+password');
  if (!customer || !(await customer.matchPassword(password))) {
    return res.status(401).json({ message: 'Invalid customer credentials' });
  }
  res.json(authResponse(customer));
});

export const loginAdmin = asyncHandler(async (req, res) => {
  const { email, username, password } = req.body;
  const admin = await Admin.findOne(email ? { email } : { username }).select('+password');
  if (!admin || !(await admin.matchPassword(password))) {
    return res.status(401).json({ message: 'Invalid admin credentials' });
  }
  res.json(authResponse(admin));
});
