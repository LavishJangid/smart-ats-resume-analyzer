export function scoreSectionCompleteness(sectionsResult) {
  const requiredCount = 4;
  const presentCount = sectionsResult?.presentRequired?.length || 0;
  const bonusSections = (sectionsResult?.presentSections?.length || 0) - presentCount;
  const baseScore = (presentCount / requiredCount) * 90;
  const bonusScore = Math.min(10, Math.max(0, bonusSections * 5));
  const score = Math.min(100, Math.round(baseScore + bonusScore));

  return {
    score,
    weight: 0.1,
    presentSections: sectionsResult?.presentSections || [],
    missingRequired: sectionsResult?.missingRequired || [],
    details: `Detected ${presentCount}/4 core ATS sections (${sectionsResult?.presentSections?.join(', ') || 'none'}).`,
  };
}
