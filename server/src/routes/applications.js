import { Router } from 'express';
import { optionalAuth } from '../middleware/auth.js';
import { parsePositiveInt, requireFields } from '../middleware/validate.js';
import { applicationModel } from '../models/applicationModel.js';
import { NotFoundError, ValidationError } from '../utils/errors.js';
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

router.patch('/:id', (req, res, next) => {
  try {
    const id = parsePositiveInt(req.params.id, 'application id');
    const userId = req.user?.id ?? null;
    const existing = applicationModel.findById(id, userId);
    if (!existing) throw new NotFoundError('Job application not found');

    if (req.body.status !== undefined && !VALID_STATUSES.has(req.body.status)) {
      throw new ValidationError(`Invalid application status: ${req.body.status}`);
    }

    const application = applicationModel.update(id, userId, {
      company: req.body.company !== undefined ? sanitizeText(req.body.company, 150) : null,
      roleTitle: req.body.roleTitle !== undefined ? sanitizeText(req.body.roleTitle, 150) : null,
      status: req.body.status ?? null,
      atsScore: req.body.atsScore ?? null,
      salaryRange: req.body.salaryRange !== undefined ? sanitizeText(req.body.salaryRange, 80) : null,
      jobUrl: req.body.jobUrl !== undefined ? sanitizeText(req.body.jobUrl, 500) : null,
      notes: req.body.notes !== undefined ? sanitizeText(req.body.notes, 5000) : null,
      appliedAt: req.body.appliedAt !== undefined ? sanitizeText(req.body.appliedAt, 40) : null,
    });
    res.json({ application });
  } catch (err) {
    next(err);
  }
});

router.delete('/:id', (req, res, next) => {
  try {
    const id = parsePositiveInt(req.params.id, 'application id');
    const removed = applicationModel.remove(id, req.user?.id ?? null);
    if (!removed) throw new NotFoundError('Job application not found');
    res.json({ deleted: true, id });
  } catch (err) {
    next(err);
  }
});

export default router;
