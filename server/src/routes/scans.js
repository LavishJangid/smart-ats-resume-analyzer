import { Router } from 'express';
import { optionalAuth } from '../middleware/auth.js';
import { requireFields } from '../middleware/validate.js';
import { evaluateAtsCompatibility } from '../nlp/atsScoringEngine.js';
import { scanModel } from '../models/scanModel.js';
import { sanitizeText } from '../utils/sanitizers.js';

const router = Router();
router.use(optionalAuth);

router.post('/analyze', (req, res, next) => {
  try {
    requireFields(req.body, ['resumeText', 'jdText']);
    const resumeText = sanitizeText(req.body.resumeText, 100000);
    const jdText = sanitizeText(req.body.jdText, 100000);
    const resumeTitle = sanitizeText(req.body.resumeTitle || 'Untitled Resume', 200);
    const jdTitle = sanitizeText(req.body.jdTitle || 'Target Job Description', 200);
    const fileType = sanitizeText(req.body.fileType || 'text', 20);
    const save = req.body.save !== false;

    const analysis = evaluateAtsCompatibility({ resumeText, jdText, fileType });
    let scan = null;

    if (save) {
      scan = scanModel.create({
        userId: req.user?.id ?? null,
        resumeId: req.body.resumeId ?? null,
        jdId: req.body.jdId ?? null,
        resumeTitle,
        jdTitle,
        result: analysis,
      });
    }

    res.status(201).json({ analysis, scan });
  } catch (err) {
    next(err);
  }
});

export default router;
