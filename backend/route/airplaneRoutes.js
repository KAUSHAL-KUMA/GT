import express from 'express';
import {createAirplane,getAllAirplanes,getAirplaneById,updateAirplane,deleteAirplane,getAirplanesByStatus} from '../cotroller/airplaneController.js';

const router = express.Router();

// Create a new airplane
router.post('/', createAirplane);

// Get all airplanes
router.get('/', getAllAirplanes);

// Get airplanes by status
router.get('/status/:status', getAirplanesByStatus);

// Get airplane by ID
router.get('/:id', getAirplaneById);

// Update airplane
router.put('/:id', updateAirplane);

// Delete airplane
router.delete('/:id', deleteAirplane);

export default router;

