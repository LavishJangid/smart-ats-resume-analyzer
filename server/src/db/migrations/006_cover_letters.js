export const id = '006_cover_letters';

export function up(db) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS cover_letters (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
      company TEXT NOT NULL,
      role_title TEXT NOT NULL,
      tone TEXT NOT NULL DEFAULT 'executive',
      content TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
    CREATE INDEX IF NOT EXISTS idx_cover_letters_user ON cover_letters(user_id);
  `);
}
