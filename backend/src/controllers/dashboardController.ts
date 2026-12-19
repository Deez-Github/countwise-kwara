import { Request, Response } from 'express';
import prisma from '../lib/prisma';

/**
 * Get dashboard statistics
 * @param req Express Request
 * @param res Express Response
 */
export const getDashboardStats = async (req: Request, res: Response) => {
  try {
    // Fetch actual dashboard statistics from the database
    const [
      totalPopulationRecords,
      totalDatasets,
      lgasCovered,
      wardsWithBoundaries,
      communitySubmissions,
      pendingVerifications,
      approvedRecords
    ] = await Promise.all([
      prisma.populationRecord.count(),
      prisma.dataSource.count(),
      prisma.lGA.count(),
      prisma.ward.count({
        where: {
          boundaries: {
            not: null
          }
        }
      }),
      prisma.submission.count(),
      prisma.populationRecord.count({
        where: {
          verified: false
        }
      }),
      prisma.populationRecord.count({
        where: {
          verified: true
        }
      })
    ]);

    const stats = {
      totalPopulationRecords,
      totalDatasets,
      lgasCovered,
      wardsWithBoundaries,
      communitySubmissions,
      pendingVerifications,
      approvedRecords,
      lastUpdated: new Date().toISOString()
    };

    res.status(200).json({
      success: true,
      data: stats
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch dashboard statistics',
      message: (error as Error).message
    });
  }
};