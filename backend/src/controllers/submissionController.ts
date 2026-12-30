import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import prisma from '../lib/prisma';

/**
 * Get all submissions
 * @param req Express Request
 * @param res Express Response
 */
export const getSubmissions = async (req: Request, res: Response): Promise<any> => {
  try {
    const submissions = await prisma.submission.findMany({
      include: { submittedBy: { select: { id: true, name: true } } },
      orderBy: { createdAt: 'desc' }
    });

    res.status(200).json({
      success: true,
      data: submissions
    });
  } catch (error) {
    console.error('Submission list query failed:', error instanceof Error ? error.name : 'Unknown error');
    res.status(500).json({
      success: false,
      error: 'Failed to fetch submissions',
      message: 'Submission data is temporarily unavailable'
    });
  }
};

/**
 * Get submission by ID
 * @param req Express Request
 * @param res Express Response
 */
export const getSubmissionById = async (req: Request, res: Response): Promise<any> => {
  try {
    const { id } = req.params;
    
    const submission = await prisma.submission.findUnique({
      where: { id: Number(id) },
      include: { submittedBy: { select: { id: true, name: true } } }
    });

    if (!submission || (!req.user || (req.user.role !== 'admin' && req.user.role !== 'verifier' && submission.submittedById !== req.user.userId))) {
      return res.status(404).json({
        success: false,
        error: 'Submission not found'
      });
    }

    res.status(200).json({
      success: true,
      data: submission
    });
  } catch (error) {
    console.error('Submission lookup failed:', error instanceof Error ? error.name : 'Unknown error');
    res.status(500).json({
      success: false,
      error: 'Failed to fetch submission',
      message: 'Submission data is temporarily unavailable'
    });
  }
};

/**
 * Create new submission
 * @param req Express Request
 * @param res Express Response
 */
export const createSubmission = async (req: Request, res: Response): Promise<any> => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, error: 'Invalid submission fields', details: errors.array() });
    }
    if (!req.user) {
      return res.status(401).json({ success: false, error: 'Authentication required' });
    }
    const { title, description, data } = req.body;
    const submission = await prisma.submission.create({
      data: {
        title,
        description: description || null,
        data: data ? JSON.stringify(data) : null,
        submittedById: req.user.userId
      },
      select: { id: true, title: true, description: true, status: true, createdAt: true }
    });

    res.status(201).json({
      success: true,
      data: submission,
      message: 'Submission created successfully'
    });
  } catch (error) {
    console.error('Submission create failed:', error instanceof Error ? error.name : 'Unknown error');
    res.status(500).json({
      success: false,
      error: 'Failed to create submission',
      message: 'Submission could not be saved'
    });
  }
};

/**
 * Update submission status
 * @param req Express Request
 * @param res Express Response
 */
export const updateSubmissionStatus = async (req: Request, res: Response): Promise<any> => {
  try {
    const { id } = req.params;
    const { status, reviewNotes } = req.body;
    if (!['approved', 'rejected', 'pending'].includes(status) || (reviewNotes !== undefined && typeof reviewNotes !== 'string')) {
      return res.status(400).json({ success: false, error: 'A valid status and optional review notes are required' });
    }
    if (!req.user) {
      return res.status(401).json({ success: false, error: 'Authentication required' });
    }
    await prisma.submission.update({
      where: { id: Number(id) },
      data: {
        status,
        reviewNotes: reviewNotes || null,
        reviewedById: req.user.userId
      }
    });

    res.status(200).json({
      success: true,
      message: 'Submission status updated successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to update submission status',
      message: 'Submission status could not be updated'
    });
  }
};

/**
 * Delete submission
 * @param req Express Request
 * @param res Express Response
 */
export const deleteSubmission = async (req: Request, res: Response): Promise<any> => {
  try {
    const { id } = req.params;

    await prisma.submission.delete({ where: { id: Number(id) } });

    res.status(200).json({
      success: true,
      message: 'Submission deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to delete submission',
      message: 'Submission could not be deleted'
    });
  }
};

/**
 * Upload submission file
 * @param req Express Request
 * @param res Express Response
 */
export const uploadSubmissionFile = async (req: Request, res: Response): Promise<any> => {
  try {
    const file = req.file;

    if (!file) {
      return res.status(400).json({
        success: false,
        error: 'No file uploaded'
      });
    }

    res.status(501).json({
      success: false,
      error: 'Submission file storage is not configured',
      message: 'The file was validated but not stored. Configure a private storage provider before uploading evidence.'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to upload submission file',
      message: 'Submission file could not be processed'
    });
  }
};