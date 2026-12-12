import { Router } from 'express';
import { optionalAuth } from '../middleware/auth.js';
import { parsePositiveInt, requireFields } from '../middleware/validate.js';
import { evaluateAtsCompatibility } from '../nlp/atsScoringEngine.js';
import { extractKeywords } from '../nlp/keywordExtractor.js';
import { formatScanAsMarkdown } from '../nlp/reportExporter.js';
import { scanModel } from '../models/scanModel.js';
import { NotFoundError } from '../utils/errors.js';
import { sanitizeText } from '../utils/sanitizers.js';

const router = Router();
router.use(optionalAuth);

router.get('/', (req, res, next) => {
  try {
    const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 50));
    const scans = scanModel.listByUser(req.user?.id ?? null, limit);
    res.json({ scans });
  } catch (err) {
    next(err);
  }
});

router.get('/:id', (req, res, next) => {
  try {
    const id = parsePositiveInt(req.params.id, 'scan id');
    const scan = scanModel.findById(id, req.user?.id ?? null);
    if (!scan) throw new NotFoundError('Scan record not found');
    res.json({ scan });
  } catch (err) {
    next(err);
  }
});

router.get('/:id/export', (req, res, next) => {
  try {
    const id = parsePositiveInt(req.params.id, 'scan id');
    const scan = scanModel.findById(id, req.user?.id ?? null);
    if (!scan) throw new NotFoundError('Scan record not found');
    const markdown = formatScanAsMarkdown(scan);
    res.setHeader('Content-Type', 'text/markdown; charset=utf-8');
    res.setHeader('Content-Disposition', `attachment; filename="ats-report-${id}.md"`);
    res.send(markdown);
  } catch (err) {
    next(err);
  }
});

router.post('/extract-keywords', (req, res, next) => {
  try {
    requireFields(req.body, ['text']);
    const text = sanitizeText(req.body.text, 100000);
    const limit = Math.min(50, Math.max(5, Number(req.body.limit) || 25));
    const keywords = extractKeywords(text, limit);
    res.json(keywords);
  } catch (err) {
    next(err);
  }
});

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

router.delete('/:id', (req, res, next) => {
  try {
    const id = parsePositiveInt(req.params.id, 'scan id');
    const removed = scanModel.remove(id, req.user?.id ?? null);
    if (!removed) throw new NotFoundError('Scan record not found');
    res.json({ deleted: true, id });
  } catch (err) {
    next(err);
  }
});

export default router;
