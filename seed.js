// seed.js
import mongoose from 'mongoose';
import dotenv from 'dotenv';

import User from './models/User.js';
import Train from './models/Train.js';
import Booking from './models/Booking.js';

dotenv.config();

const MONGO_URI = process.env.MONGO_URI;

// Sample Users
const usersData = [
  {
    name: 'John Doe',
    email: 'john@example.com',
    password: 'password123',
    phone: '1234567890',
    isAdmin: false,
  },
  {
    name: 'Admin User',
    email: 'admin@admin.com',
    password: 'admin123',
    phone: '0000000000',
    isAdmin: true,
  },
];

// Sample Trains
const trainsData = [
  {
    trainNumber: '12001',
    name: 'Shatabdi Express',
    source: 'New Delhi',
    destination: 'Lucknow',
    departureTime: '06:00',
    arrivalTime: '12:30',
    duration: '6h 30m',
    classes: [
      { name: 'Sleeper (SL)', fare: 400, seatsAvailable: 100 },
      { name: '3AC (3A)', fare: 1100, seatsAvailable: 50 },
      { name: '2AC (2A)', fare: 1800, seatsAvailable: 20 },
    ],
  },
  {
    trainNumber: '12419',
    name: 'Gomti Express',
    source: 'New Delhi',
    destination: 'Lucknow',
    departureTime: '14:15',
    arrivalTime: '21:30',
    duration: '7h 15m',
    classes: [
      { name: 'Sleeper (SL)', fare: 350, seatsAvailable: 200 },
      { name: '3AC (3A)', fare: 950, seatsAvailable: 80 },
    ],
  },
  {
    trainNumber: '12004',
    name: 'Deccan Queen',
    source: 'Mumbai',
    destination: 'Pune',
    departureTime: '17:10',
    arrivalTime: '20:25',
    duration: '3h 15m',
    classes: [
      { name: 'Chair Car (CC)', fare: 150, seatsAvailable: 300 },
      { name: 'AC Chair Car (ACC)', fare: 550, seatsAvailable: 60 },
    ],
  },
];

async function seedDatabase() {
  try {
    console.log('📡 Connecting to MongoDB...');
    await mongoose.connect(MONGO_URI);

    console.log('🧹 Clearing old collections...');
    await User.deleteMany({});
    await Train.deleteMany({});
    await Booking.deleteMany({});

    console.log('👤 Inserting sample users...');
    await User.insertMany(usersData);

    console.log('🚆 Inserting sample trains...');
    await Train.insertMany(trainsData);

    console.log('\n🎉 DATABASE SEEDED SUCCESSFULLY!');
    console.log('--------------------------------------');
    console.log('ADMIN LOGIN DETAILS:');
    console.log('Email: admin@admin.com');
    console.log('Password: admin123');
    console.log('--------------------------------------');

    await mongoose.disconnect();
    console.log('🔌 MongoDB disconnected. Done!');
  } catch (error) {
    console.error('❌ Error while seeding:', error.message);
    process.exit(1);
  }
}

seedDatabase();
