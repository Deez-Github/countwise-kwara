import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import { json } from 'body-parser';

// Load environment variables
dotenv.config();

// Import routes
import dashboardRoutes from './routes/dashboard';
import populationRoutes from './routes/population';
import geographicRoutes from './routes/geographic';
import dataSourceRoutes from './routes/datasources';
import submissionRoutes from './routes/submissions';
import fieldproofRoutes from './routes/fieldproof';
import verificationRoutes from './routes/verification';
import reportRoutes from './routes/reports';
import authRoutes from './routes/auth';

// Import middleware
import { errorHandler } from './middleware/errorHandler';
import { notFound } from './middleware/notFound';

const app = express();
const PORT = process.env.PORT || 3000;
app.set('trust proxy', 1);

// CORS configuration for production
const corsOptions = {
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true,
  optionsSuccessStatus: 200
};

// Security middleware
app.use(helmet());
app.use(cors(corsOptions));
app.use(json({ limit: '2mb' }));

// Logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Routes
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/population', populationRoutes);
app.use('/api/geographic', geographicRoutes);
app.use('/api/datasources', dataSourceRoutes);
app.use('/api/submissions', submissionRoutes);
app.use('/api/fieldproof', fieldproofRoutes);
app.use('/api/verification', verificationRoutes);
app.use('/api/reports', reportRoutes);
app.use('/api/auth', authRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'OK', message: 'CountWise Kwara API is running' });
});

// Error handling middleware
app.use(notFound);
app.use(errorHandler);

// Start server
app.listen(PORT, () => {
  console.log(`CountWise Kwara Backend Server running on port ${PORT}`);
});

export default app;