export function scoreKeywordMatch(matchResult) {
  const { jdSkills, matchedSkills, tokenCoverage } = matchResult;

  if (!jdSkills.length) {
    return {
      score: Math.min(100, Math.max(20, tokenCoverage)),
      weight: 0.4,
      details: 'Evaluated using general keyword token coverage (no technical dictionary skills in JD).',
    };
  }

  const skillRatio = matchedSkills.length / jdSkills.length;
  const blended = skillRatio * 0.8 + (tokenCoverage / 100) * 0.2;
  const score = Math.min(100, Math.max(0, Math.round(blended * 100)));

  return {
    score,
    weight: 0.4,
    details: `Matched ${matchedSkills.length} of ${jdSkills.length} target skills (${tokenCoverage}% token coverage).`,
  };
}
