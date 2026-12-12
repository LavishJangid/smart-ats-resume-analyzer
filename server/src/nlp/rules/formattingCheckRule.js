export function scoreFormattingChecks(parsedResume) {
  const checks = [];
  let passed = 0;

  const hasEmail = Boolean(parsedResume.contact?.email);
  checks.push({ id: 'contact_email', label: 'Professional email detected', passed: hasEmail });
  if (hasEmail) passed += 1;

  const hasProfileLink = Boolean(parsedResume.contact?.linkedin || parsedResume.contact?.github);
  checks.push({ id: 'profile_link', label: 'LinkedIn or GitHub profile URL present', passed: hasProfileLink });
  if (hasProfileLink) passed += 1;

  const idealLength = parsedResume.wordCount >= 180 && parsedResume.wordCount <= 1100;
  checks.push({
    id: 'word_count',
    label: `Optimal length (${parsedResume.wordCount} words; target 180–1100)`,
    passed: idealLength,
  });
  if (idealLength) passed += 1;

  const hasBullets = parsedResume.bulletCount >= 3;
  checks.push({
    id: 'bullet_structure',
    label: `Uses scannable bullet points (${parsedResume.bulletCount} found)`,
    passed: hasBullets,
  });
  if (hasBullets) passed += 1;

  const noUnsupportedChars = !/[\u25A0-\u25FF\u2600-\u26FF]/.test(parsedResume.normalizedText || '');
  checks.push({ id: 'ats_safe_chars', label: 'Free of ATS-unfriendly box/dingbat symbols', passed: noUnsupportedChars });
  if (noUnsupportedChars) passed += 1;

  const score = Math.round((passed / checks.length) * 100);
  return {
    score,
    weight: 0.1,
    checks,
    passedCount: passed,
    totalChecks: checks.length,
  };
}
