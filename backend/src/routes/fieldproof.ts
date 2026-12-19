import express from 'express';
import { 
  validateDataset,
  getValidationResults,
  getAIAnalysis,
  compareRecords,
  detectDuplicates,
  generateReport
} from '../controllers/fieldproofController';

const router = express.Router();

/**
 * @route POST /api/fieldproof/validate
 * @desc Validate dataset
 * @access Public
 */
router.post('/validate', validateDataset);

/**
 * @route GET /api/fieldproof/results/:datasetId
 * @desc Get validation results for dataset
 * @access Public
 */
router.get('/results/:datasetId', getValidationResults);

/**
 * @route POST /api/fieldproof/ai-analysis
 * @desc Get AI analysis of dataset
 * @access Public
 */
router.post('/ai-analysis', getAIAnalysis);

/**
 * @route POST /api/fieldproof/compare
 * @desc Compare records
 * @access Public
 */
router.post('/compare', compareRecords);

/**
 * @route POST /api/fieldproof/duplicates
 * @desc Detect duplicate records
 * @access Public
 */
router.post('/duplicates', detectDuplicates);

/**
 * @route POST /api/fieldproof/report
 * @desc Generate validation report
 * @access Public
 */
router.post('/report', generateReport);

export default router;