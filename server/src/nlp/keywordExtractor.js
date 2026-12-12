import { extractNgrams, tokenize } from './tokenizer.js';
import { extractSkillsFromText } from './skillDictionary.js';

export function extractKeywords(text = '', limit = 25) {
  const skills = extractSkillsFromText(text);
  const tokens = tokenize(text);
  const bigrams = extractNgrams(tokens, 2);

  const freq = new Map();
  for (const token of tokens) {
    if (token.length >= 3) {
      freq.set(token, (freq.get(token) || 0) + 1);
    }
  }
  for (const gram of bigrams) {
    freq.set(gram, (freq.get(gram) || 0) + 1);
  }

  const topTerms = [...freq.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, limit)
    .map(([term, count]) => ({ term, count }));

  return {
    skills,
    topTerms,
    totalTokens: tokens.length,
  };
}
