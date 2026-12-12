import { Router } from 'express';
import { optionalAuth } from '../middleware/auth.js';
import { requireFields } from '../middleware/validate.js';
import { applicationModel } from '../models/applicationModel.js';
import { ValidationError } from '../utils/errors.js';
import { sanitizeText } from '../utils/sanitizers.js';

const VALID_STATUSES = new Set(['saved', 'applied', 'interviewing', 'offer', 'rejected']);
const router = Router();
router.use(optionalAuth);

router.get('/', (req, res, next) => {
  try {
    const status = req.query.status ? String(req.query.status) : null;
    const applications = applicationModel.listByUser(req.user?.id ?? null, status);
    res.json({ applications });
  } catch (err) {
    next(err);
  }
});

router.get('/stats', (req, res, next) => {
  try {
    const stats = applicationModel.getStats(req.user?.id ?? null);
    res.json({ stats });
  } catch (err) {
    next(err);
  }
});

router.post('/', (req, res, next) => {
  try {
    requireFields(req.body, ['company', 'roleTitle']);
    const status = req.body.status || 'saved';
    if (!VALID_STATUSES.has(status)) {
      throw new ValidationError(`Invalid application status: ${status}`);
    }
    const application = applicationModel.create({
      userId: req.user?.id ?? null,
      company: sanitizeText(req.body.company, 150),
      roleTitle: sanitizeText(req.body.roleTitle, 150),
      status,
      atsScore: req.body.atsScore ?? null,
      salaryRange: sanitizeText(req.body.salaryRange || '', 80),
      jobUrl: sanitizeText(req.body.jobUrl || '', 500),
      notes: sanitizeText(req.body.notes || '', 5000),
      appliedAt: sanitizeText(req.body.appliedAt || '', 40),
    });
    res.status(201).json({ application });
  } catch (err) {
    next(err);
  }
});

export default router;
