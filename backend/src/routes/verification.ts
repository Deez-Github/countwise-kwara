import express from 'express';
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
router.get('/pending', getPendingReviews);

/**
 * @route GET /api/verification/tasks
 * @desc Get all review tasks
 * @access Private/Reviewer
 */
router.get('/tasks', getReviewTasks);

/**
 * @route POST /api/verification/tasks
 * @desc Create new review task
 * @access Private/Reviewer
 */
router.post('/tasks', createReviewTask);

/**
 * @route PUT /api/verification/tasks/:id
 * @desc Update review task
 * @access Private/Reviewer
 */
router.put('/tasks/:id', updateReviewTask);

/**
 * @route GET /api/verification/history
 * @desc Get review history
 * @access Private/Reviewer
 */
router.get('/history', getReviewHistory);

/**
 * @route POST /api/verification/approve/:submissionId
 * @desc Approve submission
 * @access Private/Reviewer
 */
router.post('/approve/:submissionId', approveSubmission);

/**
 * @route POST /api/verification/reject/:submissionId
 * @desc Reject submission
 * @access Private/Reviewer
 */
router.post('/reject/:submissionId', rejectSubmission);

/**
 * @route POST /api/verification/clarify/:submissionId
 * @desc Request clarification for submission
 * @access Private/Reviewer
 */
router.post('/clarify/:submissionId', requestClarification);

export default router;