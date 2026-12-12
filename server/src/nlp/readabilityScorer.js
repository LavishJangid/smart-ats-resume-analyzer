import { scoreReadability } from './rules/readabilityRule.js';

export function computeReadabilityProfile(text = '') {
  const ruleResult = scoreReadability(text);
  const words = String(text).trim().split(/\s+/).filter(Boolean);
  const wordCount = words.length;
  const estimatedReadMinutes = Math.max(0.5, Number((wordCount / 220).toFixed(1)));

  let grade = 'Clear & Concise';
  if (ruleResult.score < 60) grade = 'Dense / Needs Tightening';
  else if (ruleResult.score < 80) grade = 'Moderate Complexity';

  return {
    ...ruleResult,
    wordCount,
    estimatedReadMinutes,
    grade,
  };
}
