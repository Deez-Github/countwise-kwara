import express from 'express';
import { authenticateToken, requireRole } from '../middleware/auth';
import { 
  generatePopulationReport,
  generateCoverageReport,
  generateQualityReport,
  generateActivityReport,
  exportReport
} from '../controllers/reportController';

const router = express.Router();
const reportAccess = [authenticateToken, requireRole(['admin', 'verifier'])];

/**
 * @route POST /api/reports/population
 * @desc Generate population report
 * @access Private/Admin or Verifier
 */
router.post('/population', ...reportAccess, generatePopulationReport);

/**
 * @route POST /api/reports/coverage
 * @desc Generate geographic coverage report
 * @access Private/Admin or Verifier
 */
router.post('/coverage', ...reportAccess, generateCoverageReport);

/**
 * @route POST /api/reports/quality
 * @desc Generate data quality report
 * @access Private/Admin or Verifier
 */
router.post('/quality', ...reportAccess, generateQualityReport);

/**
 * @route POST /api/reports/activity
 * @desc Generate activity report
 * @access Private/Admin or Verifier
 */
router.post('/activity', ...reportAccess, generateActivityReport);

/**
 * @route GET /api/reports/export/:format
 * @desc Export report in specified format
 * @access Private/Admin or Verifier
 */
router.get('/export/:format', ...reportAccess, exportReport);

export default router;