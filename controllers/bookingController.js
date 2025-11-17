// controllers/bookingController.js
import Booking from '../models/Booking.js';
import Train from '../models/Train.js';

const generatePNR = () => `PNR${Math.floor(Math.random() * 90000) + 10000}`;

// GET /api/bookings
export const getBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id }).lean();

    const normalized = bookings.map((b) => ({
      id: b.pnr,
      trainId: b.train?.toString(),
      trainName: b.trainName,
      trainNumber: b.trainNumber,
      source: b.source,
      destination: b.destination,
      journeyDate: b.journeyDate,
      selectedClass: b.selectedClass,
      totalFare: b.totalFare,
      paymentMethod: b.paymentMethod,
      status: b.status,
      passengers: b.passengers || [],
    }));

    res.status(200).json(normalized);
  } catch (err) {
    console.error('Get bookings error:', err.message);
    res.status(500).json({ message: 'Server error fetching bookings' });
  }
};

// POST /api/bookings  ✅ DECREASE seatsAvailable in DB
export const createBooking = async (req, res) => {
  try {
    const {
      trainId,
      journeyDate,
      passengers = [],
      selectedClass, // e.g. "Sleeper (SL)" / "3AC (3A)"
      totalFare,
      paymentMethod,
    } = req.body;

    // 1) Load train (real Mongoose document)
    const train = await Train.findById(trainId);
    if (!train) {
      return res.status(404).json({ message: 'Train not found' });
    }

    const passengerCount = passengers.length || 1;

    // 2) Find the chosen class in train.classes
    const cls = train.classes.find((c) => c.name === selectedClass);
    if (!cls) {
      return res.status(400).json({ message: 'Selected class not found on this train' });
    }

    // 3) Check availability
    if (cls.seatsAvailable < passengerCount) {
      return res
        .status(400)
        .json({ message: `Only ${cls.seatsAvailable} seats available in ${cls.name}` });
    }

    // 4) 🔻 Decrease available seats
    cls.seatsAvailable -= passengerCount;

    // 5) Save updated train to DB
    await train.save();

    // 6) Create booking
    const pnr = generatePNR();

    const newBooking = new Booking({
      pnr,
      user: req.user._id,
      train: train._id,
      trainName: train.name,
      trainNumber: train.trainNumber,
      source: train.source,
      destination: train.destination,
      journeyDate,
      selectedClass,
      totalFare,
      paymentMethod,
      status: 'Confirmed',
      passengers,
    });

    const saved = await newBooking.save();

    // 7) (Optional) send updated class availability back
    const updatedTrain = await Train.findById(train._id).lean();
    const availability = (updatedTrain.classes || []).map((c) => ({
      id: c._id.toString(),
      name: c.name,
      fare: c.fare,
      seatsAvailable: c.seatsAvailable,
      status: c.seatsAvailable > 0 ? `Available ${c.seatsAvailable}` : 'Not Available',
    }));

    res.status(201).json({
      id: saved.pnr,
      userId: req.user._id.toString(),
      trainId: train._id.toString(),
      trainName: train.name,
      trainNumber: train.trainNumber,
      source: train.source,
      destination: train.destination,
      journeyDate,
      selectedClass,
      totalFare,
      paymentMethod,
      status: saved.status,
      passengers: saved.passengers,
      availability, // 👈 updated seat counts per class
    });
  } catch (err) {
    console.error('Create booking error:', err.message);
    res.status(500).json({ message: 'Server error creating booking' });
  }
};

// PUT /api/bookings/:id/cancel  ✅ INCREASE seatsAvailable in DB
export const cancelBooking = async (req, res) => {
  try {
    const { id } = req.params; // PNR

    const booking = await Booking.findOne({ pnr: id, user: req.user._id });
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found or not authorized' });
    }

    if (booking.status === 'Cancelled') {
      return res.status(400).json({ message: 'Booking is already cancelled' });
    }

    // 🔺 Add back seats in train document
    let availability = [];
    try {
      const train = await Train.findById(booking.train);
      if (train) {
        const cls = train.classes.find((c) => c.name === booking.selectedClass);
        const passengerCount = (booking.passengers || []).length || 1;

        if (cls) {
          cls.seatsAvailable += passengerCount;
          await train.save();
        }

        const updatedTrain = await Train.findById(train._id).lean();
        availability = (updatedTrain.classes || []).map((c) => ({
          id: c._id.toString(),
          name: c.name,
          fare: c.fare,
          seatsAvailable: c.seatsAvailable,
          status: c.seatsAvailable > 0 ? `Available ${c.seatsAvailable}` : 'Not Available',
        }));
      }
    } catch (e) {
      console.error('Error updating train seats while cancelling:', e.message);
    }

    booking.status = 'Cancelled';
    await booking.save();

    res.status(200).json({
      message: 'Booking cancelled successfully',
      refundAmount: booking.totalFare * 0.9, // example refund logic
      booking: {
        id: booking.pnr,
        trainName: booking.trainName,
        trainNumber: booking.trainNumber,
        status: booking.status,
        totalFare: booking.totalFare,
        journeyDate: booking.journeyDate,
        source: booking.source,
        destination: booking.destination,
        passengers: booking.passengers,
      },
      availability, // 👈 updated seat counts after cancel
    });
  } catch (err) {
    console.error('Cancel booking error:', err.message);
    res.status(500).json({ message: 'Server error cancelling booking' });
  }
};
