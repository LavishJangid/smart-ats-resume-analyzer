import { analyzeActionVerbs } from '../actionVerbs.js';

export function scoreActionVerbs(resumeText = '', bulletCount = 0) {
  const analysis = analyzeActionVerbs(resumeText);
  const targetVerbs = Math.max(4, Math.min(12, bulletCount || 6));
  const densityRatio = Math.min(1, analysis.uniqueVerbCount / targetVerbs);
  const weakPenalty = Math.min(25, analysis.weakPhrases.length * 8);
  const score = Math.max(0, Math.min(100, Math.round(densityRatio * 100 - weakPenalty)));

  return {
    score,
    weight: 0.15,
    ...analysis,
    details: `Detected ${analysis.uniqueVerbCount} unique strong action verbs and ${analysis.weakPhrases.length} weak passive phrases.`,
  };
}
