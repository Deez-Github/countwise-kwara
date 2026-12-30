import { Request, Response } from 'express';
import prisma from '../lib/prisma';

// Mock function for FieldProof validation when AI is not available
export const validateDataQuality = async (data: any): Promise<any> => {
  // Deterministic validation logic that works without AI
  const validationResults = {
    isValid: true,
    confidence: 0.85,
    issues: [] as string[],
    suggestions: [] as string[],
    fieldScores: {} as Record<string, number>
  };

  // Basic validation rules
  if (data.population && typeof data.population === 'number') {
    if (data.population < 0) {
      validationResults.isValid = false;
      validationResults.issues.push('Population cannot be negative');
    }
    if (data.population > 1000000) {
      validationResults.issues.push('Population seems unusually high - please verify');
      validationResults.confidence = 0.6;
    }
    validationResults.fieldScores.population = data.population > 0 ? 1 : 0;
  }

  if (data.year && typeof data.year === 'number') {
    const currentYear = new Date().getFullYear();
    if (data.year < 1900 || data.year > currentYear + 5) {
      validationResults.issues.push(`Year ${data.year} seems invalid - should be between 1900 and ${currentYear + 5}`);
      validationResults.confidence = 0.7;
    }
    validationResults.fieldScores.year = (data.year >= 1900 && data.year <= currentYear + 5) ? 1 : 0.5;
  }

  // Gender consistency check
  if (data.maleCount && data.femaleCount && data.population) {
    const genderTotal = data.maleCount + data.femaleCount;
    if (Math.abs(genderTotal - data.population) > 10) {
      validationResults.issues.push('Gender counts do not match total population');
      validationResults.fieldScores.genderConsistency = 0.3;
    } else {
      validationResults.fieldScores.genderConsistency = 1;
    }
  }

  return validationResults;
};

/**
 * Validate dataset
 * @param req Express Request
 * @param res Express Response
 */
export const validateDataset = async (req: Request, res: Response) => {
  try {
    const dataset = req.body;

    // Check if OpenRouter API key is configured
    const hasApiKey = process.env.OPENROUTER_API_KEY && 
                     process.env.OPENROUTER_API_KEY !== 'your_openrouter_api_key_here';
    
    let validationResults;
    
    if (hasApiKey) {
      // Use AI validation if API key is available
      try {
        validationResults = await validateWithAI(dataset);
      } catch (error) {
        console.warn('AI validation failed; deterministic validation used:', error instanceof Error ? error.name : 'Unknown error');
        validationResults = await validateDataQuality(dataset);
      }
    } else {
      // Use deterministic validation as fallback
      validationResults = await validateDataQuality(dataset);
    }

    res.status(200).json({
      success: true,
      data: {
        validationResults: [validationResults],
        issuesFound: validationResults.issues.length,
        passed: validationResults.isValid,
        confidence: validationResults.confidence
      },
      message: 'Dataset validation completed'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to validate dataset',
      message: 'Dataset validation could not be completed'
    });
  }
};

/**
 * Get validation results for dataset
 * @param req Express Request
 * @param res Express Response
 */
export const getValidationResults = async (req: Request, res: Response) => {
  try {
    const { datasetId } = req.params;
    
    // In a real implementation, this would fetch actual validation results
    // For now, return mock data
    res.status(200).json({
      success: true,
      data: {
        datasetId,
        results: [{
          isValid: true,
          confidence: 0.95,
          issues: [],
          suggestions: []
        }]
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch validation results',
      message: 'Validation results are temporarily unavailable'
    });
  }
};

/**
 * Get AI analysis of dataset
 * @param req Express Request
 * @param res Express Response
 */
export const getAIAnalysis = async (req: Request, res: Response) => {
  try {
    const dataset = req.body;
    
    // Check if OpenRouter API key is configured
    const hasApiKey = process.env.OPENROUTER_API_KEY && 
                     process.env.OPENROUTER_API_KEY !== 'your_openrouter_api_key_here';
    
    let analysisResults;
    
    if (hasApiKey) {
      // Use AI analysis if API key is available
      try {
        analysisResults = await analyzeWithAI(dataset);
      } catch (error) {
        console.warn('AI analysis failed; deterministic analysis used:', error instanceof Error ? error.name : 'Unknown error');
        analysisResults = await deterministicAnalysis(dataset);
      }
    } else {
      // Use deterministic analysis as fallback
      analysisResults = await deterministicAnalysis(dataset);
    }

    res.status(200).json({
      success: true,
      data: {
        analysis: analysisResults.analysis,
        recommendations: analysisResults.recommendations
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to perform AI analysis',
      message: 'Dataset analysis could not be completed'
    });
  }
};

/**
 * AI-powered validation using OpenRouter API
 * @param data Dataset to validate
 */
const validateWithAI = async (data: any): Promise<any> => {
  // Deterministic fallback - in production this would call OpenRouter API
  return await validateDataQuality(data);
};

/**
 * AI-powered analysis using OpenRouter API
 * @param data Dataset to analyze
 */
const analyzeWithAI = async (data: any): Promise<any> => {
  // Deterministic fallback - in production this would call OpenRouter API
  return await deterministicAnalysis(data);
};

/**
 * Deterministic analysis for fallback
 * @param data Dataset to analyze
 */
const deterministicAnalysis = async (data: any): Promise<any> => {
  const analysis = {
    analysis: 'Dataset quality analysis results',
    recommendations: [] as string[],
    riskScore: 0.85,
    completeness: 0.90
  };

  // Simple analysis logic
  if (data.population && data.population > 10000) {
    analysis.recommendations.push('High population count detected - consider additional verification');
  }

  if (data.year && data.year < 2010) {
    analysis.recommendations.push('Historical data detected - cross-reference with other sources');
  }

  return analysis;
};

/**
 * Compare records
 * @param req Express Request
 * @param res Express Response
 */
export const compareRecords = async (req: Request, res: Response) => {
  try {
    const records = req.body.records;
    
    // Simple record comparison logic
    const discrepancies: Array<{ field: string; values: any[]; difference: number }> = [];
    const comparison = 'Record comparison analysis completed';
    
    if (records && Array.isArray(records) && records.length > 1) {
      // Compare first two records as example
      const record1 = records[0];
      const record2 = records[1];
      
      if (record1.population !== record2.population) {
        discrepancies.push({
          field: 'population',
          values: [record1.population, record2.population],
          difference: Math.abs(record1.population - record2.population)
        });
      }
    }

    res.status(200).json({
      success: true,
      data: {
        comparison,
        discrepancies
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to compare records',
      message: 'Records could not be compared'
    });
  }
};

/**
 * Detect duplicate records
 * @param req Express Request
 * @param res Express Response
 */
export const detectDuplicates = async (req: Request, res: Response) => {
  try {
    const records = req.body.records;
    
    // Simple duplicate detection logic
    const duplicates: any[] = [];
    const potentialDuplicates: any[] = [];
    
    if (records && Array.isArray(records)) {
      // Group records by ward and year to find potential duplicates
      const groupedRecords: Record<string, any[]> = {};
      
      records.forEach(record => {
        const key = `${record.wardId}-${record.year}`;
        if (!groupedRecords[key]) {
          groupedRecords[key] = [];
        }
        groupedRecords[key].push(record);
      });
      
      // Find actual duplicates (same ward, year, and population)
      Object.values(groupedRecords).forEach(group => {
        if (group.length > 1) {
          const firstRecord = group[0];
          const isDuplicate = group.every(record => 
            record.population === firstRecord.population &&
            record.dataSourceId === firstRecord.dataSourceId
          );
          
          if (isDuplicate) {
            duplicates.push(...group);
          } else {
            potentialDuplicates.push(...group);
          }
        }
      });
    }

    res.status(200).json({
      success: true,
      data: {
        duplicates,
        potentialDuplicates
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to detect duplicates',
      message: 'Duplicate detection could not be completed'
    });
  }
};

/**
 * Generate validation report
 * @param req Express Request
 * @param res Express Response
 */
export const generateReport = async (req: Request, res: Response) => {
  try {
    const reportData = req.body;
    
    // Generate a mock validation report
    const report = {
      title: 'FieldProof Validation Report',
      generatedAt: new Date().toISOString(),
      summary: {
        totalRecords: reportData.totalRecords || 0,
        validRecords: reportData.validRecords || 0,
        invalidRecords: reportData.invalidRecords || 0,
        overallConfidence: reportData.overallConfidence || 0.85
      },
      details: reportData.details || [],
      recommendations: [
        'Review records with low confidence scores',
        'Verify data sources for consistency',
        'Cross-reference with official statistics where available'
      ]
    };

    res.status(200).json({
      success: true,
      data: {
        report,
        summary: report.summary
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to generate validation report',
      message: 'Validation report could not be generated'
    });
  }
};