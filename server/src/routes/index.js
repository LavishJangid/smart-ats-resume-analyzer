import { Router } from 'express';
import healthRoutes from './health.js';
import authRoutes from './auth.js';
import resumeRoutes from './resumes.js';
import jdRoutes from './jds.js';
import scanRoutes from './scans.js';
import analyticsRoutes from './analytics.js';
import applicationRoutes from './applications.js';
import coverLetterRoutes from './coverLetters.js';
import demoRoutes from './demo.js';
import { createRateLimiter } from '../middleware/rateLimit.js';

const router = Router();
const authLimiter = createRateLimiter({ windowMs: 60_000, maxRequests: 30 });
const scanLimiter = createRateLimiter({ windowMs: 60_000, maxRequests: 60 });

router.use('/health', healthRoutes);
router.use('/auth', authLimiter, authRoutes);
router.use('/resumes', resumeRoutes);
router.use('/jds', jdRoutes);
router.use('/scans', scanLimiter, scanRoutes);
router.use('/analytics', analyticsRoutes);
router.use('/applications', applicationRoutes);
router.use('/cover-letters', coverLetterRoutes);
router.use('/demo', demoRoutes);

export default router;
