import express from 'express';
import { authenticateToken, requireRole } from '../middleware/auth';

const reviewerOnly = [authenticateToken, requireRole(['admin', 'verifier'])];
import { 
  getPendingReviews,
  getReviewTasks,
  createReviewTask,
  updateReviewTask,
  getReviewHistory,
  approveSubmission,
  rejectSubmission,
  requestClarification
} from '../controllers/verificationController';

const router = express.Router();

/**
 * @route GET /api/verification/pending
 * @desc Get pending review tasks
 * @access Private/Reviewer
 */
router.get('/pending', ...reviewerOnly, getPendingReviews);

/**
 * @route GET /api/verification/tasks
 * @desc Get all review tasks
 * @access Private/Reviewer
 */
router.get('/tasks', ...reviewerOnly, getReviewTasks);

/**
 * @route POST /api/verification/tasks
 * @desc Create new review task
 * @access Private/Reviewer
 */
router.post('/tasks', ...reviewerOnly, createReviewTask);

/**
 * @route PUT /api/verification/tasks/:id
 * @desc Update review task
 * @access Private/Reviewer
 */
router.put('/tasks/:id', ...reviewerOnly, updateReviewTask);

/**
 * @route GET /api/verification/history
 * @desc Get review history
 * @access Private/Reviewer
 */
router.get('/history', ...reviewerOnly, getReviewHistory);

/**
 * @route POST /api/verification/approve/:submissionId
 * @desc Approve submission
 * @access Private/Reviewer
 */
router.post('/approve/:submissionId', ...reviewerOnly, approveSubmission);

/**
 * @route POST /api/verification/reject/:submissionId
 * @desc Reject submission
 * @access Private/Reviewer
 */
router.post('/reject/:submissionId', ...reviewerOnly, rejectSubmission);

/**
 * @route POST /api/verification/clarify/:submissionId
 * @desc Request clarification for submission
 * @access Private/Reviewer
 */
router.post('/clarify/:submissionId', ...reviewerOnly, requestClarification);

export default router;