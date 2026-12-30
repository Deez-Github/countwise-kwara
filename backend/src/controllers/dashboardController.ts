import { Request, Response } from 'express';
import prisma from '../lib/prisma';
import { calculateRecordCompleteness, isDatasetClass } from '../utils/dataIntegrity';

/**
 * Get dashboard statistics
 * @param req Express Request
 * @param res Express Response
 */
export const getDashboardStats = async (req: Request, res: Response): Promise<any> => {
  try {
    const [
      totalPopulationRecords,
      totalDatasets,
      lgasCovered,
      wardsWithBoundaries,
      communitySubmissions,
      pendingVerifications,
      approvedRecords,
      demonstrationRecords,
      recordsWithMetadata,
      totalWards,
      wardsWithRecords,
      recordsByDatasetClass,
      comparisonRecords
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
      }),
      prisma.populationRecord.count({ where: { datasetClass: 'demonstration_data' } }),
      prisma.populationRecord.findMany({
        include: {
          dataSource: true,
          ward: true
        }
      }),
      prisma.ward.count(),
      prisma.populationRecord.groupBy({
        by: ['wardId'],
        _count: { _all: true }
      }),
      prisma.populationRecord.groupBy({
        by: ['datasetClass'],
        _count: { _all: true }
      }),
      prisma.populationRecord.findMany({
        where: {
          verified: true,
          datasetClass: {
            in: ['historical_census_count', 'modelled_estimate', 'population_projection']
          }
        },
        include: {
          ward: { include: { lga: true } },
          dataSource: true
        },
        orderBy: [{ year: 'desc' }, { id: 'asc' }]
      })
    ]);

    const completenessAverage = recordsWithMetadata.length
      ? Math.round(
          recordsWithMetadata.reduce(
            (sum, record) => sum + calculateRecordCompleteness(record),
            0
          ) / recordsWithMetadata.length
        )
      : 0;

    const comparisonGroups = new Map<string, {
      name: string;
      year: number;
      datasetClass: string;
      source: string;
      referencePeriod: string | null;
      population: number;
      wardIds: Set<number>;
      hasDuplicateWard: boolean;
    }>();

    for (const record of comparisonRecords) {
      if (!isDatasetClass(record.datasetClass) || record.datasetClass === 'demonstration_data') {
        continue;
      }
      const referencePeriod = record.referencePeriod || record.dataSource.referencePeriod;
      if (!referencePeriod) {
        continue;
      }
      const key = [
        record.ward.lga.name,
        record.datasetClass,
        record.year,
        record.dataSource.name,
        referencePeriod || ''
      ].join('|');
      const group = comparisonGroups.get(key) || {
        name: record.ward.lga.name,
        year: record.year,
        datasetClass: record.datasetClass,
        source: record.dataSource.name,
        referencePeriod,
        population: 0,
        wardIds: new Set<number>(),
        hasDuplicateWard: false
      };
      if (group.wardIds.has(record.wardId)) {
        group.hasDuplicateWard = true;
      }
      group.wardIds.add(record.wardId);
      group.population += record.population;
      comparisonGroups.set(key, group);
    }

    const lgaComparison = Array.from(comparisonGroups.values())
      .filter((group) => !group.hasDuplicateWard)
      .map(({ wardIds, hasDuplicateWard, ...group }) => ({
        ...group,
        wardCount: wardIds.size
      }));

    const stats = {
      totalPopulationRecords,
      totalDatasets,
      lgasCovered,
      wardsWithBoundaries,
      totalWards,
      wardsWithRecords: wardsWithRecords.length,
      geographicCoverage: totalWards
        ? Math.round((wardsWithRecords.length / totalWards) * 100)
        : 0,
      dataCompleteness: completenessAverage,
      communitySubmissions,
      pendingVerifications,
      approvedRecords,
      demonstrationRecords,
      datasetClassCounts: recordsByDatasetClass.map((row) => ({
        datasetClass: row.datasetClass,
        count: row._count._all
      })),
      lgaComparison,
      lastUpdated: new Date().toISOString()
    };

    res.status(200).json({
      success: true,
      data: stats
    });
  } catch (error) {
    console.error('Dashboard query failed:', error instanceof Error ? error.name : 'Unknown error');
    res.status(500).json({
      success: false,
      error: 'Failed to fetch dashboard statistics',
      message: 'Dashboard data is temporarily unavailable'
    });
  }
};