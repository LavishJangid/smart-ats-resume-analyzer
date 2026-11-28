export const id = '004_scans';

export function up(db) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS scans (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
      resume_id INTEGER REFERENCES resumes(id) ON DELETE SET NULL,
      jd_id INTEGER REFERENCES job_descriptions(id) ON DELETE SET NULL,
      resume_title TEXT NOT NULL,
      jd_title TEXT NOT NULL,
      overall_score INTEGER NOT NULL,
      keyword_score INTEGER NOT NULL DEFAULT 0,
      action_verb_score INTEGER NOT NULL DEFAULT 0,
      formatting_score INTEGER NOT NULL DEFAULT 0,
      readability_score INTEGER NOT NULL DEFAULT 0,
      section_score INTEGER NOT NULL DEFAULT 0,
      matched_skills_json TEXT NOT NULL DEFAULT '[]',
      missing_skills_json TEXT NOT NULL DEFAULT '[]',
      bonus_skills_json TEXT NOT NULL DEFAULT '[]',
      suggestions_json TEXT NOT NULL DEFAULT '[]',
      metrics_json TEXT NOT NULL DEFAULT '{}',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
    CREATE INDEX IF NOT EXISTS idx_scans_user ON scans(user_id);
    CREATE INDEX IF NOT EXISTS idx_scans_created ON scans(created_at);
  `);
}
