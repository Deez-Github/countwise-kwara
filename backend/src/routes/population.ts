import express from 'express';
import { authenticateToken, requireRole } from '../middleware/auth';
import { 
  getPopulationRecords, 
  getPopulationRecordById, 
  createPopulationRecord,
  updatePopulationRecord,
  deletePopulationRecord,
  comparePopulationSources
} from '../controllers/populationController';

const router = express.Router();

/**
 * @route GET /api/population
 * @desc Get all population records with filtering
 * @access Public
 */
router.get('/', getPopulationRecords);

/**
 * @route GET /api/population/:id
 * @desc Get population record by ID
 * @access Public
 */
router.get('/:id', getPopulationRecordById);

/**
 * @route POST /api/population
 * @desc Create new population record
 * @access Private/Admin
 */
router.post('/', authenticateToken, requireRole(['admin', 'verifier']), createPopulationRecord);

/**
 * @route PUT /api/population/:id
 * @desc Update population record
 * @access Private/Admin
 */
router.put('/:id', authenticateToken, requireRole(['admin', 'verifier']), updatePopulationRecord);

/**
 * @route DELETE /api/population/:id
 * @desc Delete population record
 * @access Private/Admin
 */
router.delete('/:id', authenticateToken, requireRole(['admin']), deletePopulationRecord);

/**
 * @route GET /api/population/compare/:source1/:source2
 * @desc Compare two population sources
 * @access Public
 */
router.get('/compare/:source1/:source2', comparePopulationSources);

export default router;