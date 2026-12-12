import { Router } from 'express';
import { optionalAuth } from '../middleware/auth.js';
import { parsePositiveInt, requireFields } from '../middleware/validate.js';
import { resumeModel } from '../models/resumeModel.js';
import { parseResumePayload } from '../nlp/resumeParser.js';
import { NotFoundError } from '../utils/errors.js';
import { sanitizeText } from '../utils/sanitizers.js';

const router = Router();
router.use(optionalAuth);

router.post('/parse', (req, res, next) => {
  try {
    requireFields(req.body, ['rawText']);
    const rawText = sanitizeText(req.body.rawText, 100000);
    const fileType = sanitizeText(req.body.fileType || 'text', 20);
    const parsed = parseResumePayload(rawText, fileType);
    res.json({ parsed });
  } catch (err) {
    next(err);
  }
});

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

router.post('/', (req, res, next) => {
  try {
    requireFields(req.body, ['title', 'rawText']);
    const title = sanitizeText(req.body.title, 200);
    const rawText = sanitizeText(req.body.rawText, 100000);
    const fileName = sanitizeText(req.body.fileName || '', 200);
    const fileType = sanitizeText(req.body.fileType || 'text', 20);
    const parsed = parseResumePayload(rawText, fileType);

    const resume = resumeModel.create({
      userId: req.user?.id ?? null,
      title,
      fileName,
      fileType,
      rawText: parsed.normalizedText,
      parsed: {
        skills: parsed.skills,
        sections: parsed.sections,
        contact: parsed.contact,
        bulletCount: parsed.bulletCount,
      },
      wordCount: parsed.wordCount,
    });
    res.status(201).json({ resume });
  } catch (err) {
    next(err);
  }
});

router.put('/:id', (req, res, next) => {
  try {
    const id = parsePositiveInt(req.params.id, 'resume id');
    const userId = req.user?.id ?? null;
    const existing = resumeModel.findById(id, userId);
    if (!existing) throw new NotFoundError('Resume not found');

    const nextText = req.body.rawText !== undefined ? sanitizeText(req.body.rawText, 100000) : existing.rawText;
    const parsed = parseResumePayload(nextText, existing.fileType);
    const resume = resumeModel.update(id, userId, {
      title: req.body.title !== undefined ? sanitizeText(req.body.title, 200) : existing.title,
      rawText: parsed.normalizedText,
      parsed: {
        skills: parsed.skills,
        sections: parsed.sections,
        contact: parsed.contact,
        bulletCount: parsed.bulletCount,
      },
      wordCount: parsed.wordCount,
    });
    res.json({ resume });
  } catch (err) {
    next(err);
  }
});

router.delete('/:id', (req, res, next) => {
  try {
    const id = parsePositiveInt(req.params.id, 'resume id');
    const removed = resumeModel.remove(id, req.user?.id ?? null);
    if (!removed) throw new NotFoundError('Resume not found');
    res.json({ deleted: true, id });
  } catch (err) {
    next(err);
  }
});

export default router;
