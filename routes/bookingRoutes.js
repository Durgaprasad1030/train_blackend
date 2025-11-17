
import express from 'express';
import { getBookings, createBooking, cancelBooking } from '../controllers/bookingController.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', authMiddleware, getBookings);
router.post('/', authMiddleware, createBooking);
router.put('/:id/cancel', authMiddleware, cancelBooking);

export default router;
