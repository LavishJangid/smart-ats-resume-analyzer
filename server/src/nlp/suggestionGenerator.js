export function generateSuggestions({
  matchResult,
  actionResult,
  metricsResult,
  sectionResult,
  formattingResult,
  readabilityResult,
}) {
  const suggestions = [];

  if (matchResult.missingSkills.length > 0) {
    const topMissing = matchResult.missingSkills.slice(0, 6).map((s) => s.skill);
    suggestions.push({
      priority: 'high',
      category: 'Keywords',
      title: 'Add missing job description skills',
      description: `Incorporate relevant skills found in the JD where truthful: ${topMissing.join(', ')}.`,
    });
  }

  if (actionResult.weakPhrases.length > 0) {
    suggestions.push({
      priority: 'high',
      category: 'Impact Language',
      title: 'Replace weak passive phrases',
      description: `Replace phrases like "${actionResult.weakPhrases.slice(0, 3).join('", "')}" with strong verbs such as Architected, Engineered, or Spearheaded.`,
    });
  } else if (actionResult.score < 70) {
    suggestions.push({
      priority: 'medium',
      category: 'Impact Language',
      title: 'Increase strong action verb variety',
      description: 'Start each experience bullet with a distinct action verb demonstrating ownership and delivery.',
    });
  }

  if (metricsResult.metricCount < 3) {
    suggestions.push({
      priority: 'high',
      category: 'Quantifiable Impact',
      title: 'Quantify achievements with numbers',
      description: 'Add measurable outcomes (e.g., latency reduced by 40%, served 50k+ users, saved \$120K) to stand out in ATS and recruiter reviews.',
    });
  }

  if (sectionResult.missingRequired.length > 0) {
    suggestions.push({
      priority: 'medium',
      category: 'Structure',
      title: 'Add missing standard ATS sections',
      description: `Consider adding clear headings for: ${sectionResult.missingRequired.join(', ')}.`,
    });
  }

  for (const check of formattingResult.checks || []) {
    if (!check.passed) {
      suggestions.push({
        priority: check.id === 'contact_email' ? 'high' : 'low',
        category: 'Formatting',
        title: `Fix formatting check: ${check.label}`,
        description: 'Ensure clean plain-text structure, bullet points, and reachable contact details for ATS parsers.',
      });
    }
  }

  if (readabilityResult.score < 75) {
    suggestions.push({
      priority: 'medium',
      category: 'Readability',
      title: 'Shorten dense sentences and bullets',
      description: `Keep bullets concise (around 12–22 words each; current average is ${readabilityResult.avgWordsPerSentence}).`,
    });
  }

  return suggestions;
}
