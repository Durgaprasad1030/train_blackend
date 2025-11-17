// controllers/trainController.js
import Train from '../models/Train.js';

// Default classes when admin doesn’t provide any
const DEFAULT_CLASSES = [
  { name: 'Sleeper Class (SL)', fare: 400, seatsAvailable: 100 },
  { name: 'AC 3 Tier (3A)', fare: 1100, seatsAvailable: 50 },
  { name: 'AC 2 Tier (2A)', fare: 1800, seatsAvailable: 20 },
];

// 🔍 USER: Search Trains
export const searchTrains = async (req, res) => {
  try {
    const { source, destination, date } = req.query;

    if (!source || !destination) {
      return res.status(400).json({ message: 'Source and destination are required' });
    }

    const matchingTrains = await Train.find({
      source: { $regex: `^${source}$`, $options: 'i' },
      destination: { $regex: `^${destination}$`, $options: 'i' },
    }).lean();

    const results = matchingTrains.map((train) => ({
      id: train._id.toString(),
      trainNumber: train.trainNumber,
      name: train.name,
      source: train.source,
      destination: train.destination,
      departureTime: train.departureTime,
      arrivalTime: train.arrivalTime,
      duration: train.duration,
      availability: (train.classes || []).map((c) => ({
        id: c._id?.toString() || c.name,
        name: c.name,
        fare: c.fare,
        seatsAvailable: c.seatsAvailable,
        status: c.seatsAvailable > 0 ? `Available ${c.seatsAvailable}` : 'Not Available',
      })),
    }));

    res.status(200).json(results);
  } catch (err) {
    console.error('Search trains error:', err.message);
    res.status(500).json({ message: 'Server error searching trains' });
  }
};

// 🛠️ ADMIN: Add Train (with optional custom classes)
export const addTrain = async (req, res) => {
  try {
    const {
      trainNumber,
      name,
      source,
      destination,
      departureTime,
      arrivalTime,
      classes,
      duration,
    } = req.body;

    console.log('AddTrain body:', JSON.stringify(req.body, null, 2));

    const newTrain = new Train({
      trainNumber,
      name,
      source,
      destination,
      departureTime,
      arrivalTime,
      duration: duration || '',
      classes: classes && classes.length > 0 ? classes : DEFAULT_CLASSES,
    });

    const saved = await newTrain.save();
    res.status(201).json(saved);
  } catch (err) {
    console.error('Add train error:', err.message);
    res.status(500).json({ message: 'Server error adding train' });
  }
};

// 🛠️ ADMIN: Update Train (explicitly updates classes + logs body)
export const updateTrain = async (req, res) => {
  try {
    const { id } = req.params;
    console.log('UpdateTrain body:', JSON.stringify(req.body, null, 2));

    const {
      trainNumber,
      name,
      source,
      destination,
      departureTime,
      arrivalTime,
      classes,
      duration,
    } = req.body;

    const train = await Train.findById(id);
    if (!train) {
      return res.status(404).json({ message: 'Train not found' });
    }

    // Update basic fields
    if (trainNumber !== undefined) train.trainNumber = trainNumber;
    if (name !== undefined) train.name = name;
    if (source !== undefined) train.source = source;
    if (destination !== undefined) train.destination = destination;
    if (departureTime !== undefined) train.departureTime = departureTime;
    if (arrivalTime !== undefined) train.arrivalTime = arrivalTime;
    if (duration !== undefined) train.duration = duration;

    // ✅ Overwrite classes if provided
    if (Array.isArray(classes)) {
      train.classes = classes.map((c) => ({
        name: c.name,
        fare: Number(c.fare),
        seatsAvailable: Number(c.seatsAvailable),
      }));
    }

    const saved = await train.save();

    res.status(200).json(saved);
  } catch (err) {
    console.error('Update train error:', err.message);
    res.status(500).json({ message: 'Server error updating train' });
  }
};

// 🛠️ ADMIN: Delete Train
export const deleteTrain = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedTrain = await Train.findByIdAndDelete(id);

    if (!deletedTrain) {
      return res.status(404).json({ message: 'Train not found' });
    }

    res.status(200).json({ message: 'Train deleted' });
  } catch (err) {
    console.error('Delete train error:', err.message);
    res.status(500).json({ message: 'Server error deleting train' });
  }
};

// 🛠️ ADMIN: Get All Trains (for AdminTrains page)
export const getAllTrains = async (req, res) => {
  try {
    const trains = await Train.find().lean();

    const normalized = trains.map((t) => ({
      id: t._id.toString(),
      trainNumber: t.trainNumber,
      name: t.name,
      source: t.source,
      destination: t.destination,
      departureTime: t.departureTime,
      arrivalTime: t.arrivalTime,
      duration: t.duration,
      classes: t.classes || [],
    }));

    res.status(200).json(normalized);
  } catch (err) {
    console.error('Get all trains error:', err.message);
    res.status(500).json({ message: 'Server error fetching trains' });
  }
};
