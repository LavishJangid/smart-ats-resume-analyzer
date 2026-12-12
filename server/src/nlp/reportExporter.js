export function formatScanAsMarkdown(scan) {
  const matched = (scan.matchedSkills || []).map((s) => `- [x] **${s.skill}** (${s.category})`).join('\n') || '- None';
  const missing = (scan.missingSkills || []).map((s) => `- [ ] **${s.skill}** (${s.category})`).join('\n') || '- None';
  const suggestions = (scan.suggestions || [])
    .map((s, idx) => `${idx + 1}. **[${s.priority.toUpperCase()}] ${s.title}** (${s.category}) — ${s.description}`)
    .join('\n') || 'No critical issues detected.';

  return `# TalentPulse ATS Optimization Report

- **Resume:** ${scan.resumeTitle || 'Untitled Resume'}
- **Target Role / JD:** ${scan.jdTitle || 'Untitled Job Description'}
- **Overall ATS Score:** **${scan.overallScore}%**
- **Generated:** ${scan.createdAt || new Date().toISOString()}

## Score Breakdown
| Dimension | Score |
| :--- | :--- |
| Keyword Match | ${scan.keywordScore ?? scan.breakdown?.keywordScore ?? 0}% |
| Action Verb Density | ${scan.actionVerbScore ?? scan.breakdown?.actionVerbScore ?? 0}% |
| Formatting Safety | ${scan.formattingScore ?? scan.breakdown?.formattingScore ?? 0}% |
| Section Completeness | ${scan.sectionScore ?? scan.breakdown?.sectionScore ?? 0}% |
| Readability | ${scan.readabilityScore ?? scan.breakdown?.readabilityScore ?? 0}% |

## Matched Skills
${matched}

## Missing Skills
${missing}

## Prioritized Optimization Recommendations
${suggestions}
`;
}
