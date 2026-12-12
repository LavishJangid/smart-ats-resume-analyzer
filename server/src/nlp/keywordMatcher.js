import { extractSkillsFromText } from './skillDictionary.js';
import { tokenize } from './tokenizer.js';

export function matchKeywords(resumeText = '', jdText = '') {
  const jdSkills = extractSkillsFromText(jdText);
  const resumeSkills = extractSkillsFromText(resumeText);

  const resumeSkillMap = new Map(resumeSkills.map((s) => [s.skill, s]));
  const jdSkillNames = new Set(jdSkills.map((s) => s.skill));

  const matchedSkills = [];
  const missingSkills = [];
  const comparisonRows = [];

  for (const jdSkill of jdSkills) {
    const resEntry = resumeSkillMap.get(jdSkill.skill);
    if (resEntry) {
      matchedSkills.push({ ...jdSkill, resumeCount: resEntry.count });
      comparisonRows.push({
        keyword: jdSkill.skill,
        category: jdSkill.category,
        jdCount: jdSkill.count,
        resumeCount: resEntry.count,
        matched: true,
      });
    } else {
      missingSkills.push(jdSkill);
      comparisonRows.push({
        keyword: jdSkill.skill,
        category: jdSkill.category,
        jdCount: jdSkill.count,
        resumeCount: 0,
        matched: false,
      });
    }
  }

  const bonusSkills = resumeSkills.filter((s) => !jdSkillNames.has(s.skill));

  // Fallback token overlap when JD has sparse dictionary skills
  const jdTokens = [...new Set(tokenize(jdText).filter((t) => t.length >= 4))];
  const resumeTokenSet = new Set(tokenize(resumeText));
  const tokenOverlapCount = jdTokens.filter((t) => resumeTokenSet.has(t)).length;
  const tokenCoverage = jdTokens.length ? tokenOverlapCount / jdTokens.length : 0;

  return {
    jdSkills,
    resumeSkills,
    matchedSkills,
    missingSkills,
    bonusSkills,
    comparisonRows,
    tokenCoverage: Math.round(tokenCoverage * 100),
  };
}
