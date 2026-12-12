import { getDb } from '../db/database.js';

function hydrate(row) {
  if (!row) return null;
  return {
    id: row.id,
    userId: row.user_id,
    company: row.company,
    roleTitle: row.role_title,
    tone: row.tone,
    content: row.content,
    createdAt: row.created_at,
  };
}

export const coverLetterModel = {
  listByUser(userId = null) {
    const rows = getDb()
      .prepare('SELECT * FROM cover_letters WHERE user_id IS ? ORDER BY id DESC')
      .all(userId);
    return rows.map(hydrate);
  },

  findById(id, userId = null) {
    const row = getDb()
      .prepare('SELECT * FROM cover_letters WHERE id = ? AND user_id IS ?')
      .get(id, userId);
    return hydrate(row);
  },

  create({ userId = null, company, roleTitle, tone = 'executive', content }) {
    const info = getDb()
      .prepare(
        'INSERT INTO cover_letters (user_id, company, role_title, tone, content) VALUES (?, ?, ?, ?, ?)'
      )
      .run(userId, company, roleTitle, tone, content);
    return this.findById(Number(info.lastInsertRowid), userId);
  },

  remove(id, userId = null) {
    const info = getDb()
      .prepare('DELETE FROM cover_letters WHERE id = ? AND user_id IS ?')
      .run(id, userId);
    return info.changes > 0;
  },
};
