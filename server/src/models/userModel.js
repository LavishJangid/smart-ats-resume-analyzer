import { getDb } from '../db/database.js';

export const userModel = {
  findByEmail(email) {
    return getDb()
      .prepare('SELECT id, name, email, password_hash, role, target_role, created_at FROM users WHERE email = ?')
      .get(email.toLowerCase());
  },

  findById(id) {
    return getDb()
      .prepare('SELECT id, name, email, role, target_role, created_at FROM users WHERE id = ?')
      .get(id);
  },

  create({ name, email, passwordHash, targetRole = '' }) {
    const info = getDb()
      .prepare('INSERT INTO users (name, email, password_hash, target_role) VALUES (?, ?, ?, ?)')
      .run(name.trim(), email.toLowerCase().trim(), passwordHash, targetRole.trim());
    return this.findById(Number(info.lastInsertRowid));
  },

  updateProfile(id, { name, targetRole }) {
    getDb()
      .prepare(
        "UPDATE users SET name = COALESCE(?, name), target_role = COALESCE(?, target_role), updated_at = datetime('now') WHERE id = ?"
      )
      .run(name ?? null, targetRole ?? null, id);
    return this.findById(id);
  },

  updatePassword(id, passwordHash) {
    getDb()
      .prepare("UPDATE users SET password_hash = ?, updated_at = datetime('now') WHERE id = ?")
      .run(passwordHash, id);
  },
};
