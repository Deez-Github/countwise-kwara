import { Request, Response } from 'express';
import prisma from '../lib/prisma';
import { calculateRecordCompleteness } from '../utils/dataIntegrity';

const baseReport = async () => {
  const records = await prisma.populationRecord.findMany({
    include: {
      ward: { include: { lga: true } },
      dataSource: true
    }
  });
  return records;
};

export const generatePopulationReport = async (_req: Request, res: Response) => {
  try {
    const records = await baseReport();
    res.status(200).json({
      success: true,
      data: {
        title: 'Population Summary',
        generatedAt: new Date().toISOString(),
        limitation: 'Counts are not estimates. Records must be compared only within matching dataset classes and reference periods.',
        records: records.map((record) => ({
          lga: record.ward.lga.name,
          ward: record.ward.name,
          population: record.population,
          datasetClass: record.datasetClass,
          referencePeriod: record.referencePeriod || record.dataSource.referencePeriod,
          source: record.dataSource.name,
          methodology: record.methodology || record.dataSource.methodology
        }))
      }
    });
  } catch (error) {
    console.error('Population report query failed:', error instanceof Error ? error.name : 'Unknown error');
    res.status(500).json({ success: false, error: 'Failed to generate population report', message: 'Report data is temporarily unavailable' });
  }
};

export const generateCoverageReport = async (_req: Request, res: Response) => {
  try {
    const [totalWards, wardsWithRecords] = await Promise.all([
      prisma.ward.count(),
      prisma.populationRecord.groupBy({ by: ['wardId'], _count: { _all: true } })
    ]);
    res.status(200).json({
      success: true,
      data: {
        title: 'Geographic Coverage',
        generatedAt: new Date().toISOString(),
        totalReferenceWards: totalWards,
        wardsWithPopulationRecords: wardsWithRecords.length,
        coveragePercent: totalWards ? Math.round((wardsWithRecords.length / totalWards) * 100) : 0,
        disclaimer: 'Coverage means records exist for a ward reference; it does not confirm complete geographic boundaries or official coverage.'
      }
    });
  } catch (error) {
    console.error('Coverage report query failed:', error instanceof Error ? error.name : 'Unknown error');
    res.status(500).json({ success: false, error: 'Failed to generate coverage report', message: 'Report data is temporarily unavailable' });
  }
};

export const generateQualityReport = async (_req: Request, res: Response) => {
  try {
    const records = await baseReport();
    const scores = records.map((record) => calculateRecordCompleteness(record));
    const average = scores.length ? Math.round(scores.reduce((sum, score) => sum + score, 0) / scores.length) : 0;
    res.status(200).json({
      success: true,
      data: {
        title: 'Data Quality Assessment',
        generatedAt: new Date().toISOString(),
        totalRecords: records.length,
        averageCompletenessPercent: average,
        recordsWithoutSources: records.filter((record) => !record.dataSource.name).length,
        recordsWithoutReferencePeriods: records.filter((record) => !(record.referencePeriod || record.dataSource.referencePeriod)).length,
        demonstrationRecords: records.filter((record) => record.datasetClass === 'demonstration_data').length
      }
    });
  } catch (error) {
    console.error('Quality report query failed:', error instanceof Error ? error.name : 'Unknown error');
    res.status(500).json({ success: false, error: 'Failed to generate quality report', message: 'Report data is temporarily unavailable' });
  }
};

export const generateActivityReport = async (_req: Request, res: Response) => {
  try {
    const [submissions, pending, approved, rejected] = await Promise.all([
      prisma.submission.count(),
      prisma.submission.count({ where: { status: 'pending' } }),
      prisma.submission.count({ where: { status: 'approved' } }),
      prisma.submission.count({ where: { status: 'rejected' } })
    ]);
    res.status(200).json({
      success: true,
      data: {
        title: 'Submission and Verification Activity',
        generatedAt: new Date().toISOString(),
        submissions,
        pending,
        approved,
        rejected
      }
    });
  } catch (error) {
    console.error('Activity report query failed:', error instanceof Error ? error.name : 'Unknown error');
    res.status(500).json({ success: false, error: 'Failed to generate activity report', message: 'Report data is temporarily unavailable' });
  }
};

export const exportReport = async (req: Request, res: Response): Promise<any> => {
  try {
    const format = String(req.params.format).toLowerCase();
    if (format !== 'csv') {
      return res.status(400).json({ success: false, error: 'Only CSV export is currently supported' });
    }
    const records = await baseReport();
    const header = 'lga,ward,population,dataset_class,reference_period,source,methodology';
    const rows = records.map((record) => [
      record.ward.lga.name,
      record.ward.name,
      record.population,
      record.datasetClass,
      record.referencePeriod || record.dataSource.referencePeriod || '',
      record.dataSource.name,
      record.methodology || record.dataSource.methodology || ''
    ].map((value) => `"${String(value ?? '').replace(/"/g, '""')}"`).join(','));
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename="countwise-population-report.csv"');
    res.status(200).send([header, ...rows].join('\n'));
  } catch (error) {
    console.error('Report export failed:', error instanceof Error ? error.name : 'Unknown error');
    res.status(500).json({ success: false, error: 'Failed to export report', message: 'Report data is temporarily unavailable' });
  }
};
