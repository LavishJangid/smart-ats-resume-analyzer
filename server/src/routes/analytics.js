import { Router } from 'express';
import { optionalAuth } from '../middleware/auth.js';
import { scanModel } from '../models/scanModel.js';
import { resumeModel } from '../models/resumeModel.js';
import { jdModel } from '../models/jdModel.js';
import { applicationModel } from '../models/applicationModel.js';

const router = Router();
router.use(optionalAuth);

router.get('/overview', (req, res, next) => {
  try {
    const userId = req.user?.id ?? null;
    const scans = scanModel.listByUser(userId, 100);
    const resumes = resumeModel.listByUser(userId);
    const jds = jdModel.listByUser(userId);
    const appStats = applicationModel.getStats(userId);

    const totalScans = scans.length;
    const avgScore = totalScans
      ? Math.round(scans.reduce((sum, s) => sum + s.overallScore, 0) / totalScans)
      : 0;
    const bestScore = totalScans ? Math.max(...scans.map((s) => s.overallScore)) : 0;
    const latestScan = scans[0] || null;

    res.json({
      overview: {
        totalScans,
        totalResumes: resumes.length,
        totalJds: jds.length,
        avgScore,
        bestScore,
        latestScore: latestScan?.overallScore ?? 0,
        applicationStats: appStats,
      },
    });
  } catch (err) {
    next(err);
  }
});

router.get('/trends', (req, res, next) => {
  try {
    const userId = req.user?.id ?? null;
    const scans = scanModel.listByUser(userId, 30).reverse();
    const trends = scans.map((s, idx) => ({
      id: s.id,
      label: `#${idx + 1}`,
      tooltip: `${s.resumeTitle} vs ${s.jdTitle}`,
      value: s.overallScore,
      keywordScore: s.keywordScore,
      actionVerbScore: s.actionVerbScore,
      formattingScore: s.formattingScore,
      createdAt: s.createdAt,
    }));
    res.json({ trends });
  } catch (err) {
    next(err);
  }
});

router.get('/skill-gaps', (req, res, next) => {
  try {
    const userId = req.user?.id ?? null;
    const scans = scanModel.listByUser(userId, 50);
    const missingMap = new Map();
    const matchedMap = new Map();

    for (const scan of scans) {
      for (const item of scan.missingSkills || []) {
        const key = item.skill;
        const cur = missingMap.get(key) || { skill: key, category: item.category, count: 0 };
        cur.count += 1;
        missingMap.set(key, cur);
      }
      for (const item of scan.matchedSkills || []) {
        const key = item.skill;
        const cur = matchedMap.get(key) || { skill: key, category: item.category, count: 0 };
        cur.count += 1;
        matchedMap.set(key, cur);
      }
    }

    const topMissing = [...missingMap.values()].sort((a, b) => b.count - a.count).slice(0, 12);
    const topMatched = [...matchedMap.values()].sort((a, b) => b.count - a.count).slice(0, 12);

    res.json({ topMissing, topMatched });
  } catch (err) {
    next(err);
  }
});

router.get('/distribution', (req, res, next) => {
  try {
    const distribution = scanModel.getScoreDistribution(req.user?.id ?? null);
    res.json({ distribution });
  } catch (err) {
    next(err);
  }
});

export default router;
