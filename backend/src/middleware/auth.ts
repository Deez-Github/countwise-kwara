import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import prisma from '../lib/prisma';
import { getConfiguredJwtSecret } from '../utils/secrets';

interface JwtPayload {
  userId: number;
}

declare global {
  namespace Express {
    interface Request {
      user?: {
        userId: number;
        role: string;
      };
    }
  }
}

export const authenticateToken = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const authHeader = req.headers.authorization;
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    res.status(401).json({
      success: false,
      error: 'Unauthorized',
      message: 'Access token required'
    });
    return;
  }

  try {
    const jwtSecret = getConfiguredJwtSecret();
    if (!jwtSecret) {
      res.status(500).json({
        success: false,
        error: 'Server configuration error',
        message: 'JWT_SECRET must be a non-placeholder secret of at least 32 characters'
      });
      return;
    }

    const decoded = jwt.verify(token, jwtSecret, { algorithms: ['HS256'] }) as JwtPayload;
    if (!Number.isInteger(decoded.userId)) {
      res.status(403).json({
        success: false,
        error: 'Forbidden',
        message: 'Invalid or expired token'
      });
      return;
    }

    void prisma.user.findUnique({
      where: { id: decoded.userId },
      select: { id: true, role: true }
    }).then((user) => {
      if (!user) {
        res.status(403).json({
          success: false,
          error: 'Forbidden',
          message: 'Invalid or expired token'
        });
        return;
      }
      req.user = { userId: user.id, role: user.role };
      next();
    }).catch(next);
  } catch (error) {
    res.status(403).json({
      success: false,
      error: 'Forbidden',
      message: 'Invalid or expired token'
    });
  }
};

export const requireRole = (roles: string[]) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!req.user) {
      res.status(401).json({
        success: false,
        error: 'Unauthorized',
        message: 'Authentication required'
      });
      return;
    }

    if (!roles.includes(req.user.role)) {
      res.status(403).json({
        success: false,
        error: 'Forbidden',
        message: 'Insufficient permissions'
      });
      return;
    }

    next();
  };
};