import express from 'express';
import { authenticateToken, requireRole } from '../middleware/auth';
import { 
  getStates,
  getLGAs,
  getWards,
  getCommunities,
  getLGAById,
  getWardById,
  createLGA,
  createWard,
  uploadGeoJSON
} from '../controllers/geographicController';

const router = express.Router();

/**
 * @route GET /api/geographic/states
 * @desc Get all states
 * @access Public
 */
router.get('/states', getStates);

/**
 * @route GET /api/geographic/lgas
 * @desc Get all LGAs with filtering
 * @access Public
 */
router.get('/lgas', getLGAs);

/**
 * @route GET /api/geographic/lgas/:id
 * @desc Get LGA by ID
 * @access Public
 */
router.get('/lgas/:id', getLGAById);

/**
 * @route POST /api/geographic/lgas
 * @desc Create new LGA
 * @access Private/Admin
 */
router.post('/lgas', authenticateToken, requireRole(['admin']), createLGA);

/**
 * @route GET /api/geographic/wards
 * @desc Get all wards with filtering
 * @access Public
 */
router.get('/wards', getWards);

/**
 * @route GET /api/geographic/wards/:id
 * @desc Get ward by ID
 * @access Public
 */
router.get('/wards/:id', getWardById);

/**
 * @route POST /api/geographic/wards
 * @desc Create new ward
 * @access Private/Admin
 */
router.post('/wards', authenticateToken, requireRole(['admin']), createWard);

/**
 * @route GET /api/geographic/communities
 * @desc Get all communities
 * @access Public
 */
router.get('/communities', getCommunities);

/**
 * @route POST /api/geographic/upload-geojson
 * @desc Upload GeoJSON boundaries
 * @access Private/Admin
 */
router.post('/upload-geojson', authenticateToken, requireRole(['admin']), uploadGeoJSON);

export default router;