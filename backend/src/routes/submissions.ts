import express from 'express';
import { 
  getSubmissions,
  getSubmissionById,
  createSubmission,
  updateSubmissionStatus,
  deleteSubmission,
  uploadSubmissionFile
} from '../controllers/submissionController';

const router = express.Router();

/**
 * @route GET /api/submissions
 * @desc Get all submissions
 * @access Public
 */
router.get('/', getSubmissions);

/**
 * @route GET /api/submissions/:id
 * @desc Get submission by ID
 * @access Public
 */
router.get('/:id', getSubmissionById);

/**
 * @route POST /api/submissions
 * @desc Create new submission
 * @access Public
 */
router.post('/', createSubmission);

/**
 * @route PUT /api/submissions/:id/status
 * @desc Update submission status
 * @access Private/Reviewer
 */
router.put('/:id/status', updateSubmissionStatus);

/**
 * @route DELETE /api/submissions/:id
 * @desc Delete submission
 * @access Private/Admin
 */
router.delete('/:id', deleteSubmission);

/**
 * @route POST /api/submissions/upload
 * @desc Upload submission file
 * @access Public
 */
router.post('/upload', uploadSubmissionFile);

export default router;