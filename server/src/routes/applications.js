import { Router } from 'express';
import { optionalAuth } from '../middleware/auth.js';
import { applicationModel } from '../models/applicationModel.js';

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

export default router;
