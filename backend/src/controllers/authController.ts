import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import prisma from '../lib/prisma';
import { authenticateCredentials } from '../services/authService';
import { validationResult } from 'express-validator';
import { getConfiguredJwtSecret } from '../utils/secrets';

const getJwtSecret = (): string => {
  const secret = getConfiguredJwtSecret();
  if (!secret) {
    throw new Error('JWT_SECRET must be a non-placeholder secret of at least 32 characters');
  }
  return secret;
};

const signToken = (userId: number, role: string): string =>
  jwt.sign({ userId, role }, getJwtSecret(), { algorithm: 'HS256', expiresIn: '1h' });

/**
 * User login
 * @param req Express Request
 * @param res Express Response
 */
export const login = async (req: Request, res: Response): Promise<any> => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, error: 'Invalid login fields' });
    }
    const { email, password } = req.body;
    if (typeof email !== 'string' || typeof password !== 'string') {
      return res.status(400).json({ success: false, error: 'Email and password are required' });
    }

    const user = await authenticateCredentials(prisma, email, password);
    if (!user) {
      return res.status(401).json({ success: false, error: 'Invalid email or password' });
    }

    const token = signToken(user.id, user.role);

    res.status(200).json({
      success: true,
      data: {
        token,
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role
        }
      },
      message: 'Login successful'
    });
  } catch (error) {
    console.error('Login failed:', error instanceof Error ? error.name : 'Unknown error');
    res.status(500).json({
      success: false,
      error: 'Login failed',
      message: 'Unable to process login at this time'
    });
  }
};

/**
 * User registration
 * @param req Express Request
 * @param res Express Response
 */
export const register = async (req: Request, res: Response): Promise<any> => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, error: 'Invalid registration fields' });
    }
    const { email, password, name } = req.body;
    if (typeof email !== 'string' || typeof password !== 'string' || password.length < 12) {
      return res.status(400).json({
        success: false,
        error: 'A valid email and a password of at least 12 characters are required'
      });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const existing = await prisma.user.findUnique({ where: { email: normalizedEmail } });
    if (existing) {
      return res.status(409).json({ success: false, error: 'An account already exists for this email' });
    }

    const user = await prisma.user.create({
      data: {
        email: normalizedEmail,
        password: await bcrypt.hash(password, 12),
        name: typeof name === 'string' ? name.trim() : null,
        role: 'user'
      }
    });

    res.status(201).json({
      success: true,
      data: { id: user.id, email: user.email, name: user.name, role: user.role },
      message: 'User registered successfully'
    });
  } catch (error) {
    console.error('Registration failed:', error instanceof Error ? error.name : 'Unknown error');
    res.status(500).json({
      success: false,
      error: 'Registration failed',
      message: 'Unable to process registration at this time'
    });
  }
};

/**
 * Refresh authentication token
 * @param req Express Request
 * @param res Express Response
 */
export const refreshToken = async (req: Request, res: Response): Promise<any> => {
  try {
    const authHeader = req.headers.authorization;
    const token = authHeader?.split(' ')[1];
    if (!token) {
      return res.status(401).json({ success: false, error: 'Access token required' });
    }
    const decoded = jwt.verify(token, getJwtSecret(), { algorithms: ['HS256'] }) as { userId: number; role: string };
    const user = await prisma.user.findUnique({ where: { id: decoded.userId } });
    if (!user) {
      return res.status(401).json({ success: false, error: 'User not found' });
    }

    res.status(200).json({
      success: true,
      data: { token: signToken(user.id, user.role) }
    });
  } catch (error) {
    if (error instanceof jwt.JsonWebTokenError || error instanceof jwt.TokenExpiredError) {
      return res.status(401).json({ success: false, error: 'Invalid or expired access token' });
    }
    console.error('Token refresh failed:', error instanceof Error ? error.name : 'Unknown error');
    res.status(500).json({
      success: false,
      error: 'Token refresh failed',
      message: 'Unable to refresh the session'
    });
  }
};

/**
 * User logout
 * @param req Express Request
 * @param res Express Response
 */
export const logout = async (req: Request, res: Response): Promise<any> => {
  try {
    res.status(501).json({
      success: false,
      error: 'Server-side token revocation is not configured',
      message: 'Clear the token on the client. This access token remains valid until it expires.'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Logout failed',
      message: 'Unable to complete logout'
    });
  }
};

/**
 * Get user profile
 * @param req Express Request
 * @param res Express Response
 */
export const getUserProfile = async (req: Request, res: Response): Promise<any> => {
  try {
    if (!req.user) {
      return res.status(401).json({ success: false, error: 'Authentication required' });
    }
    const user = await prisma.user.findUnique({
      where: { id: req.user.userId },
      select: { id: true, email: true, name: true, role: true }
    });
    if (!user) {
      return res.status(404).json({ success: false, error: 'User not found' });
    }

    res.status(200).json({
      success: true,
      data: user
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch user profile',
      message: 'Profile data is temporarily unavailable'
    });
  }
};

/**
 * Update user profile
 * @param req Express Request
 * @param res Express Response
 */
export const updateUserProfile = async (req: Request, res: Response): Promise<any> => {
  try {
    if (!req.user) {
      return res.status(401).json({ success: false, error: 'Authentication required' });
    }
    const { name } = req.body;
    if (typeof name !== 'string') {
      return res.status(400).json({ success: false, error: 'Name is required' });
    }
    await prisma.user.update({
      where: { id: req.user.userId },
      data: { name: name.trim() }
    });

    res.status(200).json({
      success: true,
      message: 'Profile updated successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to update profile',
      message: 'Profile could not be updated'
    });
  }
};