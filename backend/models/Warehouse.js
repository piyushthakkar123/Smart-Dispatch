import mongoose from 'mongoose';

const warehouseSchema = new mongoose.Schema(
  {
    warehouseName: { type: String, required: true, trim: true },
    address: { type: String, required: true, trim: true },
    city: { type: String, required: true, trim: true },
    capacity: { type: Number, required: true, min: 0 },
    availableCapacity: { type: Number, required: true, min: 0 }
  },
  { timestamps: true }
);

export default mongoose.model('Warehouse', warehouseSchema);
