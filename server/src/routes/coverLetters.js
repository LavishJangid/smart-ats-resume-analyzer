import { Router } from 'express';
import { optionalAuth } from '../middleware/auth.js';
import { requireFields } from '../middleware/validate.js';
import { generateCoverLetter } from '../nlp/coverLetterGenerator.js';
import { sanitizeText } from '../utils/sanitizers.js';

const router = Router();
router.use(optionalAuth);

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

export default router;
