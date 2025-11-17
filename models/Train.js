// models/Train.js
import mongoose from 'mongoose';

const classSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    fare: { type: Number, required: true },
    seatsAvailable: { type: Number, required: true, min: 0 },
  },
  { _id: true }
);

const trainSchema = new mongoose.Schema(
  {
    trainNumber: { type: String, required: true },
    name: { type: String, required: true },
    source: { type: String, required: true },
    destination: { type: String, required: true },
    departureTime: { type: String, required: true }, // "HH:MM"
    arrivalTime: { type: String, required: true },   // "HH:MM"
    duration: { type: String, default: '' },
    classes: [classSchema],
  },
  { timestamps: true }
);

export default mongoose.model('Train', trainSchema);
