import { Router } from 'express';
import { optionalAuth } from '../middleware/auth.js';
import { parsePositiveInt, requireFields } from '../middleware/validate.js';
import { generateCoverLetter } from '../nlp/coverLetterGenerator.js';
import { coverLetterModel } from '../models/coverLetterModel.js';
import { NotFoundError } from '../utils/errors.js';
import { sanitizeText } from '../utils/sanitizers.js';

const router = Router();
router.use(optionalAuth);

router.get('/', (req, res, next) => {
  try {
    const coverLetters = coverLetterModel.listByUser(req.user?.id ?? null);
    res.json({ coverLetters });
  } catch (err) {
    next(err);
  }
});

router.post('/generate', (req, res, next) => {
  try {
    requireFields(req.body, ['company', 'roleTitle']);
    const content = generateCoverLetter({
      candidateName: sanitizeText(req.body.candidateName || req.user?.name || 'Candidate', 120),
      company: sanitizeText(req.body.company, 150),
      roleTitle: sanitizeText(req.body.roleTitle, 150),
      tone: sanitizeText(req.body.tone || 'executive', 30),
      resumeText: sanitizeText(req.body.resumeText || '', 100000),
      jdText: sanitizeText(req.body.jdText || '', 100000),
      highlights: sanitizeText(req.body.highlights || '', 2000),
    });
    res.json({ content });
  } catch (err) {
    next(err);
  }
});

router.post('/', (req, res, next) => {
  try {
    requireFields(req.body, ['company', 'roleTitle', 'content']);
    const coverLetter = coverLetterModel.create({
      userId: req.user?.id ?? null,
      company: sanitizeText(req.body.company, 150),
      roleTitle: sanitizeText(req.body.roleTitle, 150),
      tone: sanitizeText(req.body.tone || 'executive', 30),
      content: sanitizeText(req.body.content, 50000),
    });
    res.status(201).json({ coverLetter });
  } catch (err) {
    next(err);
  }
});

router.delete('/:id', (req, res, next) => {
  try {
    const id = parsePositiveInt(req.params.id, 'cover letter id');
    const removed = coverLetterModel.remove(id, req.user?.id ?? null);
    if (!removed) throw new NotFoundError('Cover letter not found');
    res.json({ deleted: true, id });
  } catch (err) {
    next(err);
  }
});

export default router;
