export const id = '005_applications';

export function up(db) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS applications (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
      company TEXT NOT NULL,
      role_title TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'saved',
      ats_score INTEGER DEFAULT NULL,
      salary_range TEXT DEFAULT '',
      job_url TEXT DEFAULT '',
      notes TEXT DEFAULT '',
      applied_at TEXT DEFAULT '',
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
    CREATE INDEX IF NOT EXISTS idx_apps_user ON applications(user_id);
    CREATE INDEX IF NOT EXISTS idx_apps_status ON applications(status);
  `);
}
