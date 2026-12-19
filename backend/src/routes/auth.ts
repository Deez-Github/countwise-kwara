import express from 'express';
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
router.post('/login', login);

/**
 * @route POST /api/auth/register
 * @desc User registration
 * @access Public
 */
router.post('/register', register);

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
router.post('/logout', logout);

/**
 * @route GET /api/auth/profile
 * @desc Get user profile
 * @access Private
 */
router.get('/profile', getUserProfile);

/**
 * @route PUT /api/auth/profile
 * @desc Update user profile
 * @access Private
 */
router.put('/profile', updateUserProfile);

export default router;