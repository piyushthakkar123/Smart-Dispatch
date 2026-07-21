import express from 'express';
import {
  autoAdvanceShipments,
  combineDeliveries,
  createShipment,
  deleteShipment,
  getShipment,
  listShipments,
  updateShipment
} from '../controllers/shipmentController.js';
import { protectAdmin, protectCustomer } from '../middleware/auth.js';

const router = express.Router();

router.get('/shipments/auto-update', protectCustomer, autoAdvanceShipments);
router.post('/shipments/combine', protectCustomer, combineDeliveries);
router.get('/shipments', (req, res, next) => {
  const tokenRoleHint = req.headers['x-role'];
  return tokenRoleHint === 'admin' ? protectAdmin(req, res, next) : protectCustomer(req, res, next);
}, listShipments);
router.get('/shipments/:id', (req, res, next) => {
  const tokenRoleHint = req.headers['x-role'];
  return tokenRoleHint === 'admin' ? protectAdmin(req, res, next) : protectCustomer(req, res, next);
}, getShipment);
router.post('/shipments', protectAdmin, createShipment);
router.put('/shipments/:id', protectAdmin, updateShipment);
router.delete('/shipments/:id', protectAdmin, deleteShipment);

export default router;
