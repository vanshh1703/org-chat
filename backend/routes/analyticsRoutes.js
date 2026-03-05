import express from 'express';
import { getStats } from '../controllers/analyticsController.js';
import authMiddleware from '../middleware/authMiddleware.js';
import { checkRole } from '../middleware/roleMiddleware.js';

const router = express.Router();

// Stats access for admin and managers
router.get('/stats', authMiddleware, checkRole(['admin', 'manager']), getStats);

export default router;
