import { parseResumePayload } from './resumeParser.js';
import { matchKeywords } from './keywordMatcher.js';
import { scoreKeywordMatch } from './rules/keywordMatchRule.js';
import { scoreActionVerbs } from './rules/actionVerbRule.js';
import { scoreQuantifiableMetrics } from './rules/quantifiableMetricsRule.js';
import { scoreSectionCompleteness } from './rules/sectionCompletenessRule.js';
import { scoreFormattingChecks } from './rules/formattingCheckRule.js';
import { computeReadabilityProfile } from './readabilityScorer.js';
import { generateSuggestions } from './suggestionGenerator.js';

export function evaluateAtsCompatibility({ resumeText, jdText, fileType = 'text' }) {
  const parsedResume = parseResumePayload(resumeText, fileType);
  const matchResult = matchKeywords(parsedResume.normalizedText, jdText);

  const keywordRule = scoreKeywordMatch(matchResult);
  const actionRule = scoreActionVerbs(parsedResume.normalizedText, parsedResume.bulletCount);
  const metricsRule = scoreQuantifiableMetrics(parsedResume.normalizedText);
  const sectionRule = scoreSectionCompleteness(parsedResume.sections);
  const formattingRule = scoreFormattingChecks(parsedResume);
  const readabilityRule = computeReadabilityProfile(parsedResume.normalizedText);

  const weightedScore =
    keywordRule.score * keywordRule.weight +
    actionRule.score * actionRule.weight +
    metricsRule.score * metricsRule.weight +
    sectionRule.score * sectionRule.weight +
    formattingRule.score * formattingRule.weight +
    readabilityRule.score * readabilityRule.weight;

  const overallScore = Math.min(100, Math.max(0, Math.round(weightedScore)));

  const suggestions = generateSuggestions({
    matchResult,
    actionResult: actionRule,
    metricsResult: metricsRule,
    sectionResult: sectionRule,
    formattingResult: formattingRule,
    readabilityResult: readabilityRule,
  });

  return {
    overallScore,
    breakdown: {
      keywordScore: keywordRule.score,
      actionVerbScore: actionRule.score,
      metricsScore: metricsRule.score,
      sectionScore: sectionRule.score,
      formattingScore: formattingRule.score,
      readabilityScore: readabilityRule.score,
    },
    matchedSkills: matchResult.matchedSkills,
    missingSkills: matchResult.missingSkills,
    bonusSkills: matchResult.bonusSkills,
    comparisonRows: matchResult.comparisonRows,
    suggestions,
    metrics: {
      wordCount: parsedResume.wordCount,
      bulletCount: parsedResume.bulletCount,
      tokenCoverage: matchResult.tokenCoverage,
      uniqueActionVerbs: actionRule.uniqueVerbCount,
      totalVerbHits: actionRule.totalVerbHits,
      weakPhrases: actionRule.weakPhrases,
      quantifiableCount: metricsRule.metricCount,
      quantifiableExamples: metricsRule.examples,
      presentSections: sectionRule.presentSections,
      missingSections: sectionRule.missingRequired,
      formattingChecks: formattingRule.checks,
      avgWordsPerSentence: readabilityRule.avgWordsPerSentence,
      readabilityGrade: readabilityRule.grade,
      contact: parsedResume.contact,
    },
  };
}
