import { getDb } from '../db/database.js';
import { safeJsonParse } from '../utils/sanitizers.js';

function hydrate(row) {
  if (!row) return null;
  return {
    id: row.id,
    userId: row.user_id,
    resumeId: row.resume_id,
    jdId: row.jd_id,
    resumeTitle: row.resume_title,
    jdTitle: row.jd_title,
    overallScore: row.overall_score,
    keywordScore: row.keyword_score,
    actionVerbScore: row.action_verb_score,
    formattingScore: row.formatting_score,
    readabilityScore: row.readability_score,
    sectionScore: row.section_score,
    matchedSkills: safeJsonParse(row.matched_skills_json, []),
    missingSkills: safeJsonParse(row.missing_skills_json, []),
    bonusSkills: safeJsonParse(row.bonus_skills_json, []),
    suggestions: safeJsonParse(row.suggestions_json, []),
    metrics: safeJsonParse(row.metrics_json, {}),
    createdAt: row.created_at,
  };
}

export const scanModel = {
  listByUser(userId = null, limit = 50) {
    const rows = getDb()
      .prepare('SELECT * FROM scans WHERE user_id IS ? ORDER BY id DESC LIMIT ?')
      .all(userId, limit);
    return rows.map(hydrate);
  },

  findById(id, userId = null) {
    const row = getDb()
      .prepare('SELECT * FROM scans WHERE id = ? AND user_id IS ?')
      .get(id, userId);
    return hydrate(row);
  },

  create({
    userId = null,
    resumeId = null,
    jdId = null,
    resumeTitle,
    jdTitle,
    result,
  }) {
    const b = result.breakdown || {};
    const info = getDb()
      .prepare(
        `INSERT INTO scans (
          user_id, resume_id, jd_id, resume_title, jd_title,
          overall_score, keyword_score, action_verb_score, formatting_score, readability_score, section_score,
          matched_skills_json, missing_skills_json, bonus_skills_json, suggestions_json, metrics_json
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      )
      .run(
        userId,
        resumeId,
        jdId,
        resumeTitle,
        jdTitle,
        result.overallScore,
        b.keywordScore ?? 0,
        b.actionVerbScore ?? 0,
        b.formattingScore ?? 0,
        b.readabilityScore ?? 0,
        b.sectionScore ?? 0,
        JSON.stringify(result.matchedSkills || []),
        JSON.stringify(result.missingSkills || []),
        JSON.stringify(result.bonusSkills || []),
        JSON.stringify(result.suggestions || []),
        JSON.stringify(result.metrics || {})
      );
    return this.findById(Number(info.lastInsertRowid), userId);
  },

  remove(id, userId = null) {
    const info = getDb()
      .prepare('DELETE FROM scans WHERE id = ? AND user_id IS ?')
      .run(id, userId);
    return info.changes > 0;
  },

  getScoreDistribution(userId = null) {
    const row = getDb()
      .prepare(
        `SELECT
          SUM(CASE WHEN overall_score >= 80 THEN 1 ELSE 0 END) AS strong,
          SUM(CASE WHEN overall_score >= 60 AND overall_score < 80 THEN 1 ELSE 0 END) AS moderate,
          SUM(CASE WHEN overall_score < 60 THEN 1 ELSE 0 END) AS low
        FROM scans WHERE user_id IS ?`
      )
      .get(userId);
    return {
      strong: row?.strong || 0,
      moderate: row?.moderate || 0,
      low: row?.low || 0,
    };
  },
};
