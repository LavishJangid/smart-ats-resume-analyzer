import { getDb } from '../db/database.js';
import { safeJsonParse } from '../utils/sanitizers.js';

function hydrate(row) {
  if (!row) return null;
  return {
    id: row.id,
    userId: row.user_id,
    title: row.title,
    company: row.company,
    location: row.location,
    rawText: row.raw_text,
    extractedSkills: safeJsonParse(row.extracted_skills_json, []),
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export const jdModel = {
  listByUser(userId = null) {
    const rows = getDb()
      .prepare('SELECT * FROM job_descriptions WHERE user_id IS ? ORDER BY updated_at DESC, id DESC')
      .all(userId);
    return rows.map(hydrate);
  },

  findById(id, userId = null) {
    const row = getDb()
      .prepare('SELECT * FROM job_descriptions WHERE id = ? AND user_id IS ?')
      .get(id, userId);
    return hydrate(row);
  },

  create({ userId = null, title, company = '', location = '', rawText, extractedSkills = [] }) {
    const info = getDb()
      .prepare(
        'INSERT INTO job_descriptions (user_id, title, company, location, raw_text, extracted_skills_json) VALUES (?, ?, ?, ?, ?, ?)'
      )
      .run(userId, title, company, location, rawText, JSON.stringify(extractedSkills));
    return this.findById(Number(info.lastInsertRowid), userId);
  },

  update(id, userId = null, { title, company, location, rawText, extractedSkills }) {
    getDb()
      .prepare(
        "UPDATE job_descriptions SET title = COALESCE(?, title), company = COALESCE(?, company), location = COALESCE(?, location), raw_text = COALESCE(?, raw_text), extracted_skills_json = COALESCE(?, extracted_skills_json), updated_at = datetime('now') WHERE id = ? AND user_id IS ?"
      )
      .run(
        title ?? null,
        company ?? null,
        location ?? null,
        rawText ?? null,
        extractedSkills ? JSON.stringify(extractedSkills) : null,
        id,
        userId
      );
    return this.findById(id, userId);
  },

  remove(id, userId = null) {
    const info = getDb()
      .prepare('DELETE FROM job_descriptions WHERE id = ? AND user_id IS ?')
      .run(id, userId);
    return info.changes > 0;
  },
};
