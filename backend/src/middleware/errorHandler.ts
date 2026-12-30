import { Request, Response, NextFunction } from 'express';

interface ErrorResponse {
  success: false;
  error: string;
  message: string;
  stack?: string;
}

interface HttpError extends Error {
  status?: number;
  statusCode?: number;
  code?: string;
}

export const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const httpError = err as HttpError;
  console.error('Request failed:', err.name, httpError.code || 'NO_ERROR_CODE');
  const candidateStatus = httpError.code === 'LIMIT_FILE_SIZE'
    ? 413
    : httpError.statusCode || httpError.status || 500;
  const statusCode = candidateStatus >= 400 && candidateStatus <= 599 ? candidateStatus : 500;
  const errorResponse: ErrorResponse = {
    success: false,
    error: statusCode < 500 ? err.name || 'Request Error' : 'Internal Server Error',
    message: statusCode < 500 || process.env.NODE_ENV === 'development'
      ? err.message || 'Request failed'
      : 'An unexpected error occurred'
  };

  if (process.env.NODE_ENV === 'development' && statusCode >= 500) {
    errorResponse.stack = err.stack;
  }

  res.status(statusCode).json(errorResponse);
};

export const notFound = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  res.status(404).json({
    success: false,
    error: 'Not Found',
    message: `Route ${req.originalUrl} not found`
  });
};