import express from 'express';
import { authenticateToken, requireRole } from '../middleware/auth';
import { 
  getDataSources,
  getDataSourceById,
  createDataSource,
  updateDataSource,
  deleteDataSource,
  importDataSource
} from '../controllers/dataSourceController';

const router = express.Router();

/**
 * @route GET /api/datasources
 * @desc Get all data sources
 * @access Public
 */
router.get('/', getDataSources);

/**
 * @route GET /api/datasources/:id
 * @desc Get data source by ID
 * @access Public
 */
router.get('/:id', getDataSourceById);

/**
 * @route POST /api/datasources
 * @desc Create new data source
 * @access Private/Admin
 */
router.post('/', authenticateToken, requireRole(['admin']), createDataSource);

/**
 * @route PUT /api/datasources/:id
 * @desc Update data source
 * @access Private/Admin
 */
router.put('/:id', authenticateToken, requireRole(['admin']), updateDataSource);

/**
 * @route DELETE /api/datasources/:id
 * @desc Delete data source
 * @access Private/Admin
 */
router.delete('/:id', authenticateToken, requireRole(['admin']), deleteDataSource);

/**
 * @route POST /api/datasources/import
 * @desc Import data source from file
 * @access Private/Admin
 */
router.post('/import', authenticateToken, requireRole(['admin']), importDataSource);

export default router;