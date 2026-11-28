import { extractLines } from './tokenizer.js';

const SECTION_PATTERNS = {
  summary: /^(summary|professional summary|profile|objective|about me)\b/i,
  experience: /^(experience|work experience|professional experience|employment|career history)\b/i,
  skills: /^(skills|technical skills|core competencies|tech stack|technologies)\b/i,
  education: /^(education|academic background|qualifications)\b/i,
  projects: /^(projects|selected projects|key projects)\b/i,
  certifications: /^(certifications|licenses|awards|publications)\b/i,
};

export function detectSections(text = '') {
  const lines = extractLines(text);
  const detected = {};

  lines.forEach((line, idx) => {
    const clean = line.replace(/^#+\s*/, '').replace(/[:\-–—]+$/, '').trim();
    if (clean.length > 48) return;
    for (const [section, regex] of Object.entries(SECTION_PATTERNS)) {
      if (regex.test(clean) && detected[section] === undefined) {
        detected[section] = { lineIndex: idx, heading: clean };
      }
    }
  });

  const requiredSections = ['summary', 'experience', 'skills', 'education'];
  const presentRequired = requiredSections.filter((s) => Boolean(detected[s]));
  const missingRequired = requiredSections.filter((s) => !detected[s]);

  return {
    detected,
    presentSections: Object.keys(detected),
    presentRequired,
    missingRequired,
  };
}
