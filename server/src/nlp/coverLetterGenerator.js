import { extractSkillsFromText } from './skillDictionary.js';
import { extractContactInfo } from './contactExtractor.js';

export function generateCoverLetter({
  candidateName = 'Candidate',
  company = 'Your Team',
  roleTitle = 'Software Engineer',
  tone = 'executive',
  resumeText = '',
  jdText = '',
  highlights = '',
}) {
  const resumeSkills = extractSkillsFromText(resumeText).map((s) => s.skill);
  const jdSkills = extractSkillsFromText(jdText).map((s) => s.skill);
  const shared = jdSkills.filter((s) => resumeSkills.includes(s));
  const featuredSkills = (shared.length ? shared : resumeSkills).slice(0, 5);
  const contact = extractContactInfo(resumeText);

  const skillSentence = featuredSkills.length
    ? `My core technical strengths directly align with your stack, including ${featuredSkills.join(', ')}.`
    : 'My engineering background aligns closely with the technical expectations of this role.';

  const customHighlight = highlights.trim()
    ? `\n\nIn particular, ${highlights.trim()}`
    : '';

  const signOffContact = [contact.email, contact.linkedin, contact.github].filter(Boolean).join(' | ');

  if (tone === 'concise') {
    return `Dear Hiring Team at ${company},

I am writing to express my interest in the ${roleTitle} position at ${company}. ${skillSentence}${customHighlight}

I would welcome the chance to discuss how I can contribute measurable engineering impact to ${company}. Thank you for your time and consideration.

Sincerely,
${candidateName}${signOffContact ? `\n${signOffContact}` : ''}`;
  }

  if (tone === 'technical') {
    return `Dear ${company} Engineering Hiring Team,

I am excited to apply for the ${roleTitle} role at ${company}. Having designed and shipped production systems end-to-end, I thrive at the intersection of clean architecture, reliability, and developer velocity. ${skillSentence}${customHighlight}

Beyond writing maintainable code, I focus on observability, automated testing, and cross-functional collaboration to ensure features scale smoothly in production. I would love to share how my technical experience can accelerate ${company}'s upcoming roadmap.

Best regards,
${candidateName}${signOffContact ? `\n${signOffContact}` : ''}`;
  }

  return `Dear Hiring Manager at ${company},

It is with great enthusiasm that I submit my application for the ${roleTitle} opportunity at ${company}. Throughout my career, I have consistently delivered high-impact software initiatives that combine strong engineering fundamentals with clear business outcomes. ${skillSentence}${customHighlight}

I am drawn to ${company}'s mission and would appreciate the opportunity to discuss how my leadership, problem-solving rigor, and technical execution can add immediate value to your team. Thank you for reviewing my application.

Warm regards,
${candidateName}${signOffContact ? `\n${signOffContact}` : ''}`;
}
