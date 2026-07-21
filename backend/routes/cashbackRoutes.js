import express from 'express';
import { adminCashback, customerCashback, updateCashback } from '../controllers/cashbackController.js';
import { protectAdmin, protectCustomer } from '../middleware/auth.js';

const router = express.Router();

router.get('/cashback', protectCustomer, customerCashback);
router.get('/admin/cashback', protectAdmin, adminCashback);
router.put('/admin/cashback/:id', protectAdmin, updateCashback);

export default router;
