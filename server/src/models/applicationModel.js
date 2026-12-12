import { getDb } from '../db/database.js';

function hydrate(row) {
  if (!row) return null;
  return {
    id: row.id,
    userId: row.user_id,
    company: row.company,
    roleTitle: row.role_title,
    status: row.status,
    atsScore: row.ats_score,
    salaryRange: row.salary_range,
    jobUrl: row.job_url,
    notes: row.notes,
    appliedAt: row.applied_at,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export const applicationModel = {
  listByUser(userId = null, status = null) {
    const db = getDb();
    const rows = status
      ? db
          .prepare('SELECT * FROM applications WHERE user_id IS ? AND status = ? ORDER BY updated_at DESC, id DESC')
          .all(userId, status)
      : db
          .prepare('SELECT * FROM applications WHERE user_id IS ? ORDER BY updated_at DESC, id DESC')
          .all(userId);
    return rows.map(hydrate);
  },

  findById(id, userId = null) {
    const row = getDb()
      .prepare('SELECT * FROM applications WHERE id = ? AND user_id IS ?')
      .get(id, userId);
    return hydrate(row);
  },

  create({
    userId = null,
    company,
    roleTitle,
    status = 'saved',
    atsScore = null,
    salaryRange = '',
    jobUrl = '',
    notes = '',
    appliedAt = '',
  }) {
    const info = getDb()
      .prepare(
        'INSERT INTO applications (user_id, company, role_title, status, ats_score, salary_range, job_url, notes, applied_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)'
      )
      .run(userId, company, roleTitle, status, atsScore, salaryRange, jobUrl, notes, appliedAt);
    return this.findById(Number(info.lastInsertRowid), userId);
  },

  update(id, userId = null, fields) {
    getDb()
      .prepare(
        "UPDATE applications SET company = COALESCE(?, company), role_title = COALESCE(?, role_title), status = COALESCE(?, status), ats_score = COALESCE(?, ats_score), salary_range = COALESCE(?, salary_range), job_url = COALESCE(?, job_url), notes = COALESCE(?, notes), applied_at = COALESCE(?, applied_at), updated_at = datetime('now') WHERE id = ? AND user_id IS ?"
      )
      .run(
        fields.company ?? null,
        fields.roleTitle ?? null,
        fields.status ?? null,
        fields.atsScore ?? null,
        fields.salaryRange ?? null,
        fields.jobUrl ?? null,
        fields.notes ?? null,
        fields.appliedAt ?? null,
        id,
        userId
      );
    return this.findById(id, userId);
  },

  remove(id, userId = null) {
    const info = getDb()
      .prepare('DELETE FROM applications WHERE id = ? AND user_id IS ?')
      .run(id, userId);
    return info.changes > 0;
  },

  getStats(userId = null) {
    const rows = getDb()
      .prepare('SELECT status, COUNT(*) as count FROM applications WHERE user_id IS ? GROUP BY status')
      .all(userId);
    const counts = { saved: 0, applied: 0, interviewing: 0, offer: 0, rejected: 0 };
    for (const r of rows) {
      counts[r.status] = r.count;
    }
    return counts;
  },
};
