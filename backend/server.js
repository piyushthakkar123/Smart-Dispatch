import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import morgan from 'morgan';
import { connectDB } from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import cashbackRoutes from './routes/cashbackRoutes.js';
import customerRoutes from './routes/customerRoutes.js';
import dashboardRoutes from './routes/dashboardRoutes.js';
import shipmentRoutes from './routes/shipmentRoutes.js';
import warehouseRoutes from './routes/warehouseRoutes.js';
import { errorHandler, notFound } from './middleware/errorHandler.js';
import { ensureDefaultAdmin } from './utils/ensureDefaultAdmin.js';

dotenv.config();
await connectDB();
await ensureDefaultAdmin();

const app = express();
const allowedOrigins = [
  process.env.CLIENT_URL,
  'http://localhost:5173',
  'http://127.0.0.1:5173'
].filter(Boolean);

app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
    return callback(new Error('Not allowed by CORS'));
  },
  credentials: true
}));
app.use(express.json());
app.use(morgan('dev'));

app.get('/api/health', (req, res) => res.json({ status: 'ok', service: 'Smart Dispatch API' }));
app.use('/api', authRoutes);
app.use('/api', customerRoutes);
app.use('/api', shipmentRoutes);
app.use('/api', warehouseRoutes);
app.use('/api', dashboardRoutes);
app.use('/api', cashbackRoutes);
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
