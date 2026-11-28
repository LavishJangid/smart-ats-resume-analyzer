import { FRONTEND_SKILLS } from './skills/frontend.js';
import { BACKEND_SKILLS } from './skills/backend.js';
import { CLOUD_DEVOPS_SKILLS } from './skills/cloudDevops.js';
import { DATA_AI_SKILLS } from './skills/dataAi.js';
import { SOFT_LEADERSHIP_SKILLS } from './skills/softLeadership.js';
import { SECURITY_TESTING_SKILLS } from './skills/securityTesting.js';

export const SKILL_DICTIONARY = [
  ...FRONTEND_SKILLS,
  ...BACKEND_SKILLS,
  ...CLOUD_DEVOPS_SKILLS,
  ...DATA_AI_SKILLS,
  ...SOFT_LEADERSHIP_SKILLS,
  ...SECURITY_TESTING_SKILLS,
];

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function extractSkillsFromText(text = '') {
  const lower = ` ${String(text).toLowerCase()} `;
  const found = [];

  for (const skill of SKILL_DICTIONARY) {
    let totalCount = 0;
    for (const alias of skill.aliases) {
      const pattern = new RegExp(`(?<![a-z0-9])${escapeRegex(alias)}(?![a-z0-9])`, 'gi');
      const matches = lower.match(pattern);
      if (matches) {
        totalCount += matches.length;
      }
    }
    if (totalCount > 0) {
      found.push({
        skill: skill.canonical,
        category: skill.category,
        count: totalCount,
      });
    }
  }

  return found.sort((a, b) => b.count - a.count || a.skill.localeCompare(b.skill));
}
