import { extractLines } from '../tokenizer.js';

export function scoreReadability(text = '') {
  const lines = extractLines(text);
  const words = String(text).trim().split(/\s+/).filter(Boolean);
  const sentences = String(text)
    .split(/[.!?\n]+/)
    .map((s) => s.trim())
    .filter((s) => s.split(/\s+/).length >= 3);

  const avgWordsPerSentence = sentences.length ? words.length / sentences.length : words.length;
  const longLines = lines.filter((l) => l.split(/\s+/).length > 35).length;

  let score = 100;
  if (avgWordsPerSentence > 26) score -= Math.min(35, Math.round((avgWordsPerSentence - 26) * 3));
  if (avgWordsPerSentence < 6 && words.length > 50) score -= 15;
  score -= Math.min(25, longLines * 5);

  return {
    score: Math.max(0, Math.min(100, score)),
    weight: 0.1,
    avgWordsPerSentence: Number(avgWordsPerSentence.toFixed(1)),
    longLineCount: longLines,
    details: `Average ${avgWordsPerSentence.toFixed(1)} words per bullet/sentence with ${longLines} overly dense lines.`,
  };
}
