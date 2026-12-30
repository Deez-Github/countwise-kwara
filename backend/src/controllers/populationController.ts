import { Request, Response } from 'express';
import prisma from '../lib/prisma';
import {
  isDatasetClass,
  calculateRecordCompleteness,
  getDatasetClassLabel
} from '../utils/dataIntegrity';

/**
 * Get all population records with filtering
 * @param req Express Request
 * @param res Express Response
 */
export const getPopulationRecords = async (req: Request, res: Response): Promise<any> => {
  try {
    const { lgaId, wardId, dataSourceId, year, datasetClass, includeDemonstration } = req.query;
    const records = await prisma.populationRecord.findMany({
      where: {
        ...(wardId ? { wardId: Number(wardId) } : {}),
        ...(dataSourceId ? { dataSourceId: Number(dataSourceId) } : {}),
        ...(year ? { year: Number(year) } : {}),
        ...(typeof datasetClass === 'string' && isDatasetClass(datasetClass) ? { datasetClass } : {}),
        ...(includeDemonstration === 'false' ? { datasetClass: { not: 'demonstration_data' } } : {})
      },
      include: {
        ward: { include: { lga: true } },
        dataSource: true
      },
      orderBy: { updatedAt: 'desc' }
    });

    const data = records.map((record) => ({
      ...record,
      datasetClassLabel: getDatasetClassLabel(record.datasetClass),
      completeness: calculateRecordCompleteness(record)
    }));

    res.status(200).json({
      success: true,
      data,
      count: data.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch population records',
      message: 'Population records are temporarily unavailable'
    });
  }
};

/**
 * Get population record by ID
 * @param req Express Request
 * @param res Express Response
 */
export const getPopulationRecordById = async (req: Request, res: Response): Promise<any> => {
  try {
    const { id } = req.params;
    
    const record = await prisma.populationRecord.findUnique({
      where: { id: Number(id) },
      include: { ward: { include: { lga: true } }, dataSource: true }
    });

    if (!record) {
      return res.status(404).json({
        success: false,
        error: 'Population record not found'
      });
    }

    res.status(200).json({
      success: true,
      data: record
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch population record',
      message: 'Population record is temporarily unavailable'
    });
  }
};

/**
 * Create new population record
 * @param req Express Request
 * @param res Express Response
 */
export const createPopulationRecord = async (req: Request, res: Response): Promise<any> => {
  try {
    if (!req.user) {
      return res.status(401).json({ success: false, error: 'Authentication required' });
    }
    const {
      wardId, dataSourceId, year, population, maleCount, femaleCount,
      age0to14, age15to64, age65plus, notes, referencePeriod, methodology,
      datasetClass
    } = req.body;

    if (!wardId || !dataSourceId || !year || !population || !isDatasetClass(datasetClass)) {
      return res.status(400).json({
        success: false,
        error: 'wardId, dataSourceId, year, population, and datasetClass are required'
      });
    }

    const record = await prisma.populationRecord.create({
      data: {
        wardId: Number(wardId),
        dataSourceId: Number(dataSourceId),
        year: Number(year),
        population: Number(population),
        maleCount: maleCount === undefined ? null : Number(maleCount),
        femaleCount: femaleCount === undefined ? null : Number(femaleCount),
        age0to14: age0to14 === undefined ? null : Number(age0to14),
        age15to64: age15to64 === undefined ? null : Number(age15to64),
        age65plus: age65plus === undefined ? null : Number(age65plus),
        notes: typeof notes === 'string' ? notes : null,
        referencePeriod: typeof referencePeriod === 'string' ? referencePeriod : null,
        methodology: typeof methodology === 'string' ? methodology : null,
        datasetClass,
        submittedById: req.user.userId
      },
      include: { ward: { include: { lga: true } }, dataSource: true }
    });

    res.status(201).json({
      success: true,
      data: record,
      message: 'Population record created successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to create population record',
      message: 'Population record could not be created'
    });
  }
};

/**
 * Update population record
 * @param req Express Request
 * @param res Express Response
 */
export const updatePopulationRecord = async (req: Request, res: Response): Promise<any> => {
  try {
    const { id } = req.params;
    const updates = req.body;
    if (updates.datasetClass && !isDatasetClass(updates.datasetClass)) {
      return res.status(400).json({ success: false, error: 'Invalid datasetClass' });
    }
    await prisma.populationRecord.update({
      where: { id: Number(id) },
      data: {
        ...(updates.year !== undefined ? { year: Number(updates.year) } : {}),
        ...(updates.population !== undefined ? { population: Number(updates.population) } : {}),
        ...(updates.referencePeriod !== undefined ? { referencePeriod: updates.referencePeriod } : {}),
        ...(updates.methodology !== undefined ? { methodology: updates.methodology } : {}),
        ...(updates.datasetClass !== undefined ? { datasetClass: updates.datasetClass } : {}),
        ...(updates.notes !== undefined ? { notes: updates.notes } : {})
      }
    });

    res.status(200).json({
      success: true,
      message: 'Population record updated successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to update population record',
      message: 'Population record could not be updated'
    });
  }
};

/**
 * Delete population record
 * @param req Express Request
 * @param res Express Response
 */
export const deletePopulationRecord = async (req: Request, res: Response): Promise<any> => {
  try {
    const { id } = req.params;
    await prisma.populationRecord.delete({ where: { id: Number(id) } });

    res.status(200).json({
      success: true,
      message: 'Population record deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to delete population record',
      message: 'Population record could not be deleted'
    });
  }
};

/**
 * Compare two population sources
 * @param req Express Request
 * @param res Express Response
 */
export const comparePopulationSources = async (req: Request, res: Response) => {
  try {
    const { source1, source2 } = req.params;

    // TODO: Implement actual population source comparison logic

    res.status(200).json({
      success: true,
      data: {
        source1: {},
        source2: {},
        comparison: {}
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to compare population sources',
      message: 'Population sources could not be compared'
    });
  }
};