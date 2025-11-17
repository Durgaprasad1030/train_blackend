import express from 'express';
import { searchTrains, addTrain, updateTrain, deleteTrain, getAllTrains } from '../controllers/trainController.js';
import authMiddleware, { adminMiddleware } from '../middleware/authMiddleware.js';


const router = express.Router();


router.get('/', searchTrains);


router.get('/all', authMiddleware, adminMiddleware, getAllTrains); 
router.post('/', authMiddleware, adminMiddleware, addTrain);
router.put('/:id', authMiddleware, adminMiddleware, updateTrain);
router.delete('/:id', authMiddleware, adminMiddleware, deleteTrain);

export default router;