import { getDb } from '../db/database.js';
import { safeJsonParse } from '../utils/sanitizers.js';

function hydrate(row) {
  if (!row) return null;
  return {
    id: row.id,
    userId: row.user_id,
    title: row.title,
    fileName: row.file_name,
    fileType: row.file_type,
    rawText: row.raw_text,
    parsed: safeJsonParse(row.parsed_json, {}),
    wordCount: row.word_count,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export const resumeModel = {
  listByUser(userId = null) {
    const rows = getDb()
      .prepare('SELECT * FROM resumes WHERE user_id IS ? ORDER BY updated_at DESC, id DESC')
      .all(userId);
    return rows.map(hydrate);
  },

  findById(id, userId = null) {
    const row = getDb()
      .prepare('SELECT * FROM resumes WHERE id = ? AND user_id IS ?')
      .get(id, userId);
    return hydrate(row);
  },

  create({ userId = null, title, fileName = '', fileType = 'text', rawText, parsed = {}, wordCount = 0 }) {
    const info = getDb()
      .prepare(
        'INSERT INTO resumes (user_id, title, file_name, file_type, raw_text, parsed_json, word_count) VALUES (?, ?, ?, ?, ?, ?, ?)'
      )
      .run(userId, title, fileName, fileType, rawText, JSON.stringify(parsed), wordCount);
    return this.findById(Number(info.lastInsertRowid), userId);
  },

  update(id, userId = null, { title, rawText, parsed, wordCount }) {
    getDb()
      .prepare(
        "UPDATE resumes SET title = COALESCE(?, title), raw_text = COALESCE(?, raw_text), parsed_json = COALESCE(?, parsed_json), word_count = COALESCE(?, word_count), updated_at = datetime('now') WHERE id = ? AND user_id IS ?"
      )
      .run(
        title ?? null,
        rawText ?? null,
        parsed ? JSON.stringify(parsed) : null,
        wordCount ?? null,
        id,
        userId
      );
    return this.findById(id, userId);
  },

  remove(id, userId = null) {
    const info = getDb()
      .prepare('DELETE FROM resumes WHERE id = ? AND user_id IS ?')
      .run(id, userId);
    return info.changes > 0;
  },
};
