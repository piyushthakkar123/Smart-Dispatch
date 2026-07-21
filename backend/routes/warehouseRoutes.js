import express from 'express';
import {
  createWarehouse,
  deleteWarehouse,
  getWarehouse,
  listWarehouses,
  updateWarehouse
} from '../controllers/warehouseController.js';
import { protectAdmin } from '../middleware/auth.js';

const router = express.Router();

router.get('/warehouses', protectAdmin, listWarehouses);
router.get('/warehouses/:id', protectAdmin, getWarehouse);
router.post('/warehouses', protectAdmin, createWarehouse);
router.put('/warehouses/:id', protectAdmin, updateWarehouse);
router.delete('/warehouses/:id', protectAdmin, deleteWarehouse);

export default router;
