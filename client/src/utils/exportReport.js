export function buildMarkdownReport(analysis, meta = {}) {
  const matched =
    (analysis.matchedSkills || [])
      .map((s) => `- [x] **${s.skill}** (${s.category || 'General'})`)
      .join('\n') || '- None';
  const missing =
    (analysis.missingSkills || [])
      .map((s) => `- [ ] **${s.skill}** (${s.category || 'General'})`)
      .join('\n') || '- None';
  const suggestions =
    (analysis.suggestions || [])
      .map((s, idx) => `${idx + 1}. **[${(s.priority || 'medium').toUpperCase()}] ${s.title}** — ${s.description}`)
      .join('\n') || 'No critical gaps detected.';

  const b = analysis.breakdown || analysis;
  return `# TalentPulse ATS Report

- **Resume:** ${meta.resumeTitle || analysis.resumeTitle || 'Untitled Resume'}
- **Target Role:** ${meta.jdTitle || analysis.jdTitle || 'Target Job Description'}
- **Overall ATS Match Score:** **${analysis.overallScore ?? 0}%**
- **Exported:** ${new Date().toLocaleString()}

## Score Breakdown
- **Keywords:** ${b.keywordScore ?? 0}%
- **Action Verbs:** ${b.actionVerbScore ?? 0}%
- **Formatting:** ${b.formattingScore ?? 0}%
- **Section Completeness:** ${b.sectionScore ?? 0}%
- **Readability:** ${b.readabilityScore ?? 0}%

## Matched Skills
${matched}

## Missing Skills
${missing}

## Recommendations
${suggestions}
`;
}

export function downloadTextFile(filename, content, mimeType = 'text/markdown;charset=utf-8') {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}

export function triggerPdfPrint() {
  window.print();
}
