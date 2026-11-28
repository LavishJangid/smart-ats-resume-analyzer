export const ACTION_VERBS = {
  leadership: ['spearheaded', 'led', 'directed', 'mentored', 'orchestrated', 'championed', 'managed', 'supervised'],
  engineering: ['architected', 'engineered', 'built', 'developed', 'implemented', 'designed', 'deployed', 'migrated', 'refactored', 'integrated'],
  optimization: ['accelerated', 'optimized', 'reduced', 'eliminated', 'improved', 'streamlined', 'automated', 'scaled', 'boosted', 'lowered'],
  impact: ['delivered', 'launched', 'pioneered', 'established', 'instituted', 'transformed', 'generated', 'achieved'],
};

export const ALL_ACTION_VERBS = new Set(Object.values(ACTION_VERBS).flat());

export const WEAK_PHRASES = [
  'responsible for',
  'duties included',
  'helped with',
  'worked on',
  'assisted in',
  'tasked with',
];

export function analyzeActionVerbs(text = '') {
  const lower = String(text).toLowerCase();
  const matchedVerbs = [];

  for (const verb of ALL_ACTION_VERBS) {
    const regex = new RegExp(`\\b${verb}\\b`, 'gi');
    const hits = lower.match(regex);
    if (hits) {
      matchedVerbs.push({ verb, count: hits.length });
    }
  }

  const weakMatches = WEAK_PHRASES.filter((phrase) => lower.includes(phrase));
  const totalVerbHits = matchedVerbs.reduce((sum, item) => sum + item.count, 0);

  return {
    matchedVerbs: matchedVerbs.sort((a, b) => b.count - a.count),
    uniqueVerbCount: matchedVerbs.length,
    totalVerbHits,
    weakPhrases: weakMatches,
  };
}
