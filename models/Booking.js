// models/Booking.js
import mongoose from 'mongoose';

const passengerSchema = new mongoose.Schema(
  {
    name: String,
    age: Number,
    gender: String,
    berth: String,
  },
  { _id: false }
);

const bookingSchema = new mongoose.Schema(
  {
    pnr: { type: String, required: true, unique: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    train: { type: mongoose.Schema.Types.ObjectId, ref: 'Train', required: true },
    trainName: String,
    trainNumber: String,
    source: String,
    destination: String,
    journeyDate: String, // keep as string (YYYY-MM-DD) to match frontend
    selectedClass: String,
    totalFare: Number,
    paymentMethod: String,
    status: { type: String, default: 'Confirmed' },
    passengers: [passengerSchema],
  },
  { timestamps: true }
);

export default mongoose.model('Booking', bookingSchema);
