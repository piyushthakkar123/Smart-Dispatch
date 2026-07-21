import dotenv from 'dotenv';
import { connectDB } from '../config/db.js';
import Admin from '../models/Admin.js';
import Customer from '../models/Customer.js';
import Shipment from '../models/Shipment.js';
import Warehouse from '../models/Warehouse.js';

dotenv.config();
await connectDB();

await Promise.all([Admin.deleteMany(), Customer.deleteMany(), Warehouse.deleteMany(), Shipment.deleteMany()]);

const admin = await Admin.create({
  username: 'admin',
  email: 'admin@smartdispatch.com',
  password: 'Admin123'
});

const customers = await Customer.create([
  {
    name: 'Priya Sharma',
    email: 'priya@example.com',
    password: 'Password123',
    phone: '+91 98765 43210',
    address: 'Sector 62, Noida',
    rewardPoints: 50,
    totalCashback: 200
  },
  {
    name: 'Rahul Mehta',
    email: 'rahul@example.com',
    password: 'Password123',
    phone: '+91 99887 76655',
    address: 'Whitefield, Bengaluru'
  }
]);

const warehouses = await Warehouse.create([
  {
    warehouseName: 'North Fulfillment Hub',
    address: 'Logistics Park, Kundli',
    city: 'Delhi NCR',
    capacity: 12000,
    availableCapacity: 7800
  },
  {
    warehouseName: 'South Distribution Center',
    address: 'Industrial Area, Hosur Road',
    city: 'Bengaluru',
    capacity: 9000,
    availableCapacity: 5200
  }
]);

await Shipment.create([
  {
    trackingId: 'SD-10001',
    customerId: customers[0]._id,
    warehouseId: warehouses[0]._id,
    source: 'Delhi NCR',
    destination: 'Noida',
    vehicle: 'DL 8C AX 4321',
    driver: 'Amit Verma',
    currentLocation: 'Kundli Hub',
    status: 'In Transit',
    estimatedDelivery: new Date(Date.now() + 86400000),
    transportationSaving: 500,
    cashbackStatus: 'Approved',
    timeline: [
      { status: 'Warehouse', location: 'North Fulfillment Hub', note: 'Order received' },
      { status: 'Packed', location: 'Dispatch bay', note: 'Packed and labelled' },
      { status: 'In Transit', location: 'Kundli Hub', note: 'Vehicle departed' }
    ]
  },
  {
    trackingId: 'SD-10002',
    customerId: customers[0]._id,
    warehouseId: warehouses[0]._id,
    source: 'Delhi NCR',
    destination: 'Noida',
    vehicle: 'DL 1L BB 2210',
    driver: 'Neeraj Singh',
    currentLocation: 'Warehouse hub',
    status: 'Warehouse',
    estimatedDelivery: new Date(Date.now() + 172800000),
    transportationSaving: 400,
    timeline: [{ status: 'Warehouse', location: 'North Fulfillment Hub', note: 'Awaiting consolidation' }]
  },
  {
    trackingId: 'SD-10003',
    customerId: customers[1]._id,
    warehouseId: warehouses[1]._id,
    source: 'Bengaluru',
    destination: 'Mysuru',
    vehicle: 'KA 05 MN 4512',
    driver: 'Suresh Rao',
    currentLocation: 'Customer gate',
    status: 'Delivered',
    estimatedDelivery: new Date(Date.now() - 86400000),
    deliveryDate: new Date(),
    transportationSaving: 300,
    cashbackStatus: 'Approved',
    timeline: [
      { status: 'Warehouse', location: 'South Distribution Center', note: 'Order received' },
      { status: 'Delivered', location: 'Mysuru', note: 'Delivered successfully' }
    ]
  }
]);

console.log('Seed complete');
console.log('Admin: admin@smartdispatch.com / Admin123');
console.log('Customer: priya@example.com / Password123');
process.exit(0);
