import { extractBullets, extractLines, normalizeText, tokenize } from './tokenizer.js';
import { extractSkillsFromText } from './skillDictionary.js';
import { detectSections } from './sectionDetector.js';
import { extractContactInfo } from './contactExtractor.js';

export function parseResumePayload(rawInput, fileType = 'text') {
  let plainText = '';

  if (fileType === 'json' || (typeof rawInput === 'string' && rawInput.trim().startsWith('{'))) {
    try {
      const obj = typeof rawInput === 'string' ? JSON.parse(rawInput) : rawInput;
      plainText = Object.entries(obj)
        .map(([k, v]) => `${k.toUpperCase()}\n${Array.isArray(v) ? v.map((i) => `- ${typeof i === 'object' ? JSON.stringify(i) : i}`).join('\n') : typeof v === 'object' ? JSON.stringify(v, null, 2) : String(v)}`)
        .join('\n\n');
    } catch {
      plainText = String(rawInput || '');
    }
  } else {
    plainText = String(rawInput || '');
  }

  const normalized = normalizeText(plainText);
  const lines = extractLines(normalized);
  const words = normalized ? normalized.split(/\s+/).filter(Boolean) : [];
  const bullets = extractBullets(normalized);
  const tokens = tokenize(normalized);
  const skills = extractSkillsFromText(normalized);
  const sections = detectSections(normalized);
  const contact = extractContactInfo(normalized);

  return {
    normalizedText: normalized,
    wordCount: words.length,
    lineCount: lines.length,
    bulletCount: bullets.length,
    bullets,
    tokens,
    skills,
    sections,
    contact,
  };
}
