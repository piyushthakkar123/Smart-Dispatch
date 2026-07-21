import mongoose from 'mongoose';

const timelineSchema = new mongoose.Schema(
  {
    status: { type: String, required: true },
    location: { type: String, required: true },
    note: { type: String, default: '' },
    timestamp: { type: Date, default: Date.now }
  },
  { _id: false }
);

const shipmentSchema = new mongoose.Schema(
  {
    trackingId: { type: String, required: true, unique: true, trim: true },
    customerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer', required: true },
    warehouseId: { type: mongoose.Schema.Types.ObjectId, ref: 'Warehouse', required: true },
    source: { type: String, required: true, trim: true },
    destination: { type: String, required: true, trim: true },
    vehicle: { type: String, required: true, trim: true },
    driver: { type: String, required: true, trim: true },
    currentLocation: { type: String, default: 'Warehouse hub' },
    status: {
      type: String,
      enum: ['Warehouse', 'Packed', 'In Transit', 'Out For Delivery', 'Delivered', 'Pending'],
      default: 'Warehouse'
    },
    estimatedDelivery: { type: Date, required: true },
    deliveryDate: { type: Date },
    transportationSaving: { type: Number, default: 0, min: 0 },
    cashback: { type: Number, default: 0, min: 0 },
    cashbackStatus: {
      type: String,
      enum: ['Pending', 'Approved', 'Rejected'],
      default: 'Pending'
    },
    combineDelivery: { type: Boolean, default: false },
    timeline: { type: [timelineSchema], default: [] }
  },
  { timestamps: true }
);

shipmentSchema.pre('save', function calculateCashback(next) {
  this.cashback = Math.round((this.transportationSaving || 0) * 0.4);
  next();
});

export default mongoose.model('Shipment', shipmentSchema);
