import { ValidationError } from '../utils/errors.js';

export function requireFields(body, fields) {
  const missing = [];
  for (const field of fields) {
    const val = body?.[field];
    if (val === undefined || val === null || (typeof val === 'string' && !val.trim())) {
      missing.push(field);
    }
  }
  if (missing.length) {
    throw new ValidationError(`Missing required fields: ${missing.join(', ')}`, { missing });
  }
}

export function parsePositiveInt(raw, label = 'id') {
  const num = Number(raw);
  if (!Number.isInteger(num) || num <= 0) {
    throw new ValidationError(`Invalid ${label}: must be a positive integer`);
  }
  return num;
}
