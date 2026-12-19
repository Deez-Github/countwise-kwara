import express from 'express';
import { 
  generatePopulationReport,
  generateCoverageReport,
  generateQualityReport,
  generateActivityReport,
  exportReport
} from '../controllers/reportController';

const router = express.Router();

/**
 * @route POST /api/reports/population
 * @desc Generate population report
 * @access Public
 */
router.post('/population', generatePopulationReport);

/**
 * @route POST /api/reports/coverage
 * @desc Generate geographic coverage report
 * @access Public
 */
router.post('/coverage', generateCoverageReport);

/**
 * @route POST /api/reports/quality
 * @desc Generate data quality report
 * @access Public
 */
router.post('/quality', generateQualityReport);

/**
 * @route POST /api/reports/activity
 * @desc Generate activity report
 * @access Public
 */
router.post('/activity', generateActivityReport);

/**
 * @route GET /api/reports/export/:format
 * @desc Export report in specified format
 * @access Public
 */
router.get('/export/:format', exportReport);

export default router;