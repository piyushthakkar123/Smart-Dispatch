import express from 'express';
import { adminDashboard, customerDashboard } from '../controllers/dashboardController.js';
import { protectAdmin, protectCustomer } from '../middleware/auth.js';

const router = express.Router();

router.get('/dashboard/customer', protectCustomer, customerDashboard);
router.get('/dashboard/admin', protectAdmin, adminDashboard);

export default router;
