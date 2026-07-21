import express from 'express';
import {
  changePassword,
  deleteCustomer,
  getCustomerOrders,
  getProfile,
  listCustomers,
  updateCustomer,
  updateProfile
} from '../controllers/customerController.js';
import { protectAdmin, protectCustomer } from '../middleware/auth.js';

const router = express.Router();

router.get('/customer/profile', protectCustomer, getProfile);
router.put('/customer/profile', protectCustomer, updateProfile);
router.put('/customer/change-password', protectCustomer, changePassword);
router.get('/admin/customers', protectAdmin, listCustomers);
router.put('/admin/customers/:id', protectAdmin, updateCustomer);
router.delete('/admin/customers/:id', protectAdmin, deleteCustomer);
router.get('/admin/customers/:id/orders', protectAdmin, getCustomerOrders);

export default router;
