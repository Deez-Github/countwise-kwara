import express from 'express';
import { getDashboardStats } from '../controllers/dashboardController';

const router = express.Router();

/**
 * @route GET /api/dashboard/stats
 * @desc Get dashboard statistics
 * @access Public
 */
router.get('/stats', getDashboardStats);

export default router;