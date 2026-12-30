import express from 'express';
import multer from 'multer';
import { body } from 'express-validator';
import { authenticateToken, requireRole } from '../middleware/auth';
import { submissionRateLimit } from '../middleware/rateLimits';
import { 
  getSubmissions,
  getSubmissionById,
  createSubmission,
  updateSubmissionStatus,
  deleteSubmission,
  uploadSubmissionFile
} from '../controllers/submissionController';

const router = express.Router();
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024, files: 1 },
  fileFilter: (_req, file, callback) => {
    const allowedTypes = ['text/csv', 'application/pdf', 'image/jpeg', 'image/png'];
    callback(null, allowedTypes.includes(file.mimetype));
  }
});

/**
 * @route GET /api/submissions
 * @desc Get all submissions
 * @access Private/Admin or Verifier
 */
router.get('/', authenticateToken, requireRole(['admin', 'verifier']), getSubmissions);

/**
 * @route GET /api/submissions/:id
 * @desc Get submission by ID
 * @access Private/Owner, Admin, or Verifier
 */
router.get('/:id', authenticateToken, getSubmissionById);

/**
 * @route POST /api/submissions
 * @desc Create new submission
 * @access Private/User
 */
router.post(
  '/',
  authenticateToken,
  submissionRateLimit,
  body('title').isString().trim().isLength({ min: 3, max: 160 }),
  body('description').optional().isString().isLength({ max: 2000 }),
  body('data').optional().isObject(),
  createSubmission
);

/**
 * @route PUT /api/submissions/:id/status
 * @desc Update submission status
 * @access Private/Reviewer
 */
router.put('/:id/status', authenticateToken, requireRole(['admin', 'verifier']), updateSubmissionStatus);

/**
 * @route DELETE /api/submissions/:id
 * @desc Delete submission
 * @access Private/Admin
 */
router.delete('/:id', authenticateToken, requireRole(['admin']), deleteSubmission);

/**
 * @route POST /api/submissions/upload
 * @desc Upload submission file
 * @access Private/User
 */
router.post(
  '/upload',
  authenticateToken,
  submissionRateLimit,
  upload.single('file'),
  uploadSubmissionFile
);

export default router;