import { Router } from 'express';
import { optionalAuth } from '../middleware/auth.js';
import { parsePositiveInt, requireFields } from '../middleware/validate.js';
import { jdModel } from '../models/jdModel.js';
import { extractSkillsFromText } from '../nlp/skillDictionary.js';
import { NotFoundError } from '../utils/errors.js';
import { sanitizeText } from '../utils/sanitizers.js';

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

router.post('/', (req, res, next) => {
  try {
    requireFields(req.body, ['title', 'rawText']);
    const title = sanitizeText(req.body.title, 200);
    const company = sanitizeText(req.body.company || '', 150);
    const location = sanitizeText(req.body.location || '', 150);
    const rawText = sanitizeText(req.body.rawText, 100000);
    const extractedSkills = extractSkillsFromText(rawText);

    const jd = jdModel.create({
      userId: req.user?.id ?? null,
      title,
      company,
      location,
      rawText,
      extractedSkills,
    });
    res.status(201).json({ jobDescription: jd });
  } catch (err) {
    next(err);
  }
});

export default router;
