import express from 'express';
import { authenticateToken } from '../middleware/auth';
import { loginRateLimit, registrationRateLimit } from '../middleware/rateLimits';
import { body } from 'express-validator';
import { 
  login,
  register,
  refreshToken,
  logout,
  getUserProfile,
  updateUserProfile
} from '../controllers/authController';

const router = express.Router();

/**
 * @route POST /api/auth/login
 * @desc User login
 * @access Public
 */
router.post(
  '/login',
  loginRateLimit,
  body('email').isEmail().normalizeEmail(),
  body('password').isString().isLength({ min: 1, max: 256 }),
  login
);

/**
 * @route POST /api/auth/register
 * @desc User registration
 * @access Public
 */
router.post(
  '/register',
  registrationRateLimit,
  body('email').isEmail().normalizeEmail(),
  body('password').isString().isLength({ min: 12, max: 256 }),
  body('name').optional().isString().isLength({ max: 120 }),
  register
);

/**
 * @route POST /api/auth/refresh
 * @desc Refresh authentication token
 * @access Public
 */
router.post('/refresh', refreshToken);

/**
 * @route POST /api/auth/logout
 * @desc User logout
 * @access Public
 */
router.post('/logout', authenticateToken, logout);

/**
 * @route GET /api/auth/profile
 * @desc Get user profile
 * @access Private
 */
router.get('/profile', authenticateToken, getUserProfile);

/**
 * @route PUT /api/auth/profile
 * @desc Update user profile
 * @access Private
 */
router.put('/profile', authenticateToken, updateUserProfile);

export default router;