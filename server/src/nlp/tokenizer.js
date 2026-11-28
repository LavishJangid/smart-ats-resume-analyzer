import { STOPWORDS } from './stopwords.js';

export function normalizeText(text = '') {
  return String(text)
    .replace(/\r\n/g, '\n')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u2013\u2014]/g, '-')
    .trim();
}

export function tokenize(text = '') {
  const cleaned = normalizeText(text)
    .toLowerCase()
    .replace(/[^a-z0-9+.#/\-\s]/g, ' ');
  return cleaned
    .split(/\s+/)
    .map((t) => t.replace(/^[.\-/]+|[.\-/]+$/g, ''))
    .filter((t) => t.length > 1 && !STOPWORDS.has(t));
}

export function extractLines(text = '') {
  return normalizeText(text)
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
}

export function extractBullets(text = '') {
  return extractLines(text)
    .filter((line) => /^[-*•▪‣]\s+|^\d+\.\s+/.test(line))
    .map((line) => line.replace(/^[-*•▪‣]\s+|^\d+\.\s+/, '').trim());
}

export function extractNgrams(tokens, n = 2) {
  const grams = [];
  for (let i = 0; i <= tokens.length - n; i += 1) {
    grams.push(tokens.slice(i, i + n).join(' '));
  }
  return grams;
}
