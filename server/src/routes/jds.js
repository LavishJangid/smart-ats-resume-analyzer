import { Router } from 'express';
import { optionalAuth } from '../middleware/auth.js';
import { parsePositiveInt } from '../middleware/validate.js';
import { jdModel } from '../models/jdModel.js';
import { NotFoundError } from '../utils/errors.js';

const router = Router();
router.use(optionalAuth);

router.get('/', (req, res, next) => {
  try {
    const items = jdModel.listByUser(req.user?.id ?? null);
    res.json({ jobDescriptions: items });
  } catch (err) {
    next(err);
  }
});

router.get('/:id', (req, res, next) => {
  try {
    const id = parsePositiveInt(req.params.id, 'job description id');
    const jd = jdModel.findById(id, req.user?.id ?? null);
    if (!jd) throw new NotFoundError('Job description not found');
    res.json({ jobDescription: jd });
  } catch (err) {
    next(err);
  }
});

export default router;
