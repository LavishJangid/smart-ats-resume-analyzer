import { Router } from 'express';
import { optionalAuth } from '../middleware/auth.js';
import { SAMPLE_JD, SAMPLE_RESUME } from '../db/seed.js';
import { parseResumePayload } from '../nlp/resumeParser.js';
import { extractSkillsFromText } from '../nlp/skillDictionary.js';
import { evaluateAtsCompatibility } from '../nlp/atsScoringEngine.js';
import { resumeModel } from '../models/resumeModel.js';
import { jdModel } from '../models/jdModel.js';
import { scanModel } from '../models/scanModel.js';
import { applicationModel } from '../models/applicationModel.js';

const router = Router();
router.use(optionalAuth);

router.post('/seed', (req, res, next) => {
  try {
    const userId = req.user?.id ?? null;
    const parsed = parseResumePayload(SAMPLE_RESUME, 'text');
    const resume = resumeModel.create({
      userId,
      title: 'Alexander Mercer — Senior Full-Stack (v3)',
      fileName: 'alexander-mercer-resume.txt',
      fileType: 'text',
      rawText: parsed.normalizedText,
      parsed: {
        skills: parsed.skills,
        sections: parsed.sections,
        contact: parsed.contact,
        bulletCount: parsed.bulletCount,
      },
      wordCount: parsed.wordCount,
    });

    const jd = jdModel.create({
      userId,
      title: 'Senior Full-Stack Engineer - Enterprise SaaS',
      company: 'Vertex AI Cloud',
      location: 'San Francisco, CA (Hybrid)',
      rawText: SAMPLE_JD,
      extractedSkills: extractSkillsFromText(SAMPLE_JD),
    });

    const baselineAnalysis = evaluateAtsCompatibility({
      resumeText: SAMPLE_RESUME.replace(/Redis|GraphQL|Kubernetes/g, 'Web'),
      jdText: SAMPLE_JD,
    });
    scanModel.create({
      userId,
      resumeId: resume.id,
      jdId: jd.id,
      resumeTitle: 'Alexander Mercer — Draft v1',
      jdTitle: jd.title,
      result: baselineAnalysis,
    });

    const refinedAnalysis = evaluateAtsCompatibility({
      resumeText: SAMPLE_RESUME,
      jdText: SAMPLE_JD,
    });
    const scan = scanModel.create({
      userId,
      resumeId: resume.id,
      jdId: jd.id,
      resumeTitle: resume.title,
      jdTitle: jd.title,
      result: refinedAnalysis,
    });

    const sampleApps = [
      { company: 'Vertex AI Cloud', roleTitle: 'Senior Full-Stack Engineer', status: 'interviewing', atsScore: refinedAnalysis.overallScore, salaryRange: '$185k - $220k' },
      { company: 'Stripe', roleTitle: 'Staff Frontend Architect', status: 'applied', atsScore: 84, salaryRange: '$210k - $245k' },
      { company: 'Linear', roleTitle: 'Product Engineer', status: 'saved', atsScore: 79, salaryRange: '$175k - $205k' },
    ];
    for (const app of sampleApps) {
      applicationModel.create({ userId, ...app });
    }

    res.status(201).json({ seeded: true, resume, jd, scan });
  } catch (err) {
    next(err);
  }
});

export default router;
