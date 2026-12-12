import { Router } from 'express';
import { optionalAuth } from '../middleware/auth.js';
import { parsePositiveInt } from '../middleware/validate.js';
import { resumeModel } from '../models/resumeModel.js';
import { NotFoundError } from '../utils/errors.js';

const router = Router();
router.use(optionalAuth);

router.get('/', (req, res, next) => {
  try {
    const items = resumeModel.listByUser(req.user?.id ?? null);
    res.json({ resumes: items });
  } catch (err) {
    next(err);
  }
});

router.get('/:id', (req, res, next) => {
  try {
    const id = parsePositiveInt(req.params.id, 'resume id');
    const resume = resumeModel.findById(id, req.user?.id ?? null);
    if (!resume) throw new NotFoundError('Resume not found');
    res.json({ resume });
  } catch (err) {
    next(err);
  }
});

export default router;
