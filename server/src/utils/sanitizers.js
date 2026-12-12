export function safeJsonParse(raw, fallback) {
  if (raw === null || raw === undefined || raw === '') return fallback;
  if (typeof raw !== 'string') return raw;
  try {
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function sanitizeText(value = '', maxLength = 50000) {
  return String(value).replace(/\0/g, '').trim().slice(0, maxLength);
}
