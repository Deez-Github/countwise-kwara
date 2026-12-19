import express from 'express';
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
router.post('/', createDataSource);

/**
 * @route PUT /api/datasources/:id
 * @desc Update data source
 * @access Private/Admin
 */
router.put('/:id', updateDataSource);

/**
 * @route DELETE /api/datasources/:id
 * @desc Delete data source
 * @access Private/Admin
 */
router.delete('/:id', deleteDataSource);

/**
 * @route POST /api/datasources/import
 * @desc Import data source from file
 * @access Private/Admin
 */
router.post('/import', importDataSource);

export default router;