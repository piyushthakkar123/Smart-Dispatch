import express from 'express';
import { loginAdmin, loginCustomer, registerCustomer } from '../controllers/authController.js';

const router = express.Router();

router.post('/auth/register', registerCustomer);
router.post('/auth/login', loginCustomer);
router.post('/admin/login', loginAdmin);

export default router;
