import * as m001 from './migrations/001_users.js';
import * as m002 from './migrations/002_resumes.js';
import * as m003 from './migrations/003_job_descriptions.js';
import * as m004 from './migrations/004_scans.js';
import * as m005 from './migrations/005_applications.js';
import * as m006 from './migrations/006_cover_letters.js';

const MIGRATIONS = [m001, m002, m003, m004, m005, m006];

export function runMigrations(db) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS _migrations (
      id TEXT PRIMARY KEY,
      applied_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `);

  const appliedRows = db.prepare('SELECT id FROM _migrations').all();
  const appliedSet = new Set(appliedRows.map((r) => r.id));

  for (const migration of MIGRATIONS) {
    if (!appliedSet.has(migration.id)) {
      migration.up(db);
      db.prepare('INSERT INTO _migrations (id) VALUES (?)').run(migration.id);
    }
  }
}
