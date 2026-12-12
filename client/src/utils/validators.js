export function isValidEmail(email = '') {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).trim());
}

export function isValidUrl(url = '') {
  if (!url.trim()) return true;
  try {
    const parsed = new URL(url.trim());
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function validateScanInputs({ resumeText = '', jdText = '' }) {
  const errors = {};
  if (resumeText.trim().length < 30) {
    errors.resumeText = 'Please paste or upload at least 30 characters of resume content.';
  }
  if (jdText.trim().length < 20) {
    errors.jdText = 'Please provide at least 20 characters for the target job description.';
  }
  return errors;
}
