/**
 * Glow Fit Database
 * SQLite3 file-based persistence using better-sqlite3
 * Synchronous API matching previous JSON interface
 */

const Database = require('better-sqlite3');
const fs = require('fs');
const path = require('path');

const dbDir = path.join(__dirname, '..', 'db');
if (!fs.existsSync(dbDir)) fs.mkdirSync(dbDir, { recursive: true });

const DB_PATH = path.join(dbDir, 'glowfit.db');

const sqlite = new Database(DB_PATH, { /* verbose: console.log */ });

// Initialize Tables
sqlite.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    gender TEXT,
    skin_tone TEXT,
    skin_type TEXT,
    body_type TEXT,
    height INTEGER,
    weight INTEGER,
    lifestyle TEXT,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS history (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    type TEXT NOT NULL,
    name TEXT NOT NULL,
    emoji TEXT,
    occasion TEXT,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS favorites (
    id TEXT PRIMARY KEY,
    user_id INTEGER NOT NULL,
    type TEXT NOT NULL,
    name TEXT NOT NULL,
    emoji TEXT,
    color TEXT,
    material TEXT,
    desc TEXT,
    occasion TEXT,
    extra TEXT,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS shares (
    token TEXT PRIMARY KEY,
    user_id INTEGER NOT NULL,
    avatar_config TEXT NOT NULL,
    outfit_name TEXT,
    expires_at TEXT,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS uploads (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    filename TEXT NOT NULL,
    skin_tone TEXT,
    face_shape TEXT,
    body_type TEXT,
    created_at TEXT NOT NULL
  );
`);

// helper to format dates since schema expects strings for compatibility with existing payload logic
const ts = () => new Date().toISOString();

// DB interface mirroring our old JSON mock DB methods
const db = {
  // --- USERS ---
  users: {
    findByEmail: (email) => {
      return sqlite.prepare('SELECT * FROM users WHERE email = ?').get(email.toLowerCase()) || null;
    },
    findById: (id) => {
      return sqlite.prepare('SELECT * FROM users WHERE id = ?').get(id) || null;
    },
    insert: (u) => {
      const created_at = ts();
      const insertStmt = sqlite.prepare(`
        INSERT INTO users (name, email, password, gender, skin_tone, skin_type, body_type, height, weight, lifestyle, created_at)
        VALUES (@name, @email, @password, @gender, @skin_tone, @skin_type, @body_type, @height, @weight, @lifestyle, @created_at)
      `);
      const payload = { ...u, created_at };
      const info = insertStmt.run(payload);
      return sqlite.prepare('SELECT * FROM users WHERE id = ?').get(info.lastInsertRowid);
    },
    update: (id, updates) => {
      const keys = Object.keys(updates).filter(k => updates[k] !== undefined);
      if (keys.length === 0) return db.users.findById(id);
      
      const setClause = keys.map(k => `${k} = @${k}`).join(', ');
      const updateStmt = sqlite.prepare(`UPDATE users SET ${setClause} WHERE id = @id`);
      
      const payload = { ...updates, id };
      updateStmt.run(payload);
      return db.users.findById(id);
    },
  },

  // --- HISTORY ---
  history: {
    findByUser: (userId, limit = 50) => {
      return sqlite.prepare('SELECT * FROM history WHERE user_id = ? ORDER BY created_at DESC LIMIT ?').all(userId, limit);
    },
    insert: (entry) => {
      const created_at = ts();
      const insertStmt = sqlite.prepare(`
        INSERT INTO history (user_id, type, name, emoji, occasion, created_at)
        VALUES (@user_id, @type, @name, @emoji, @occasion, @created_at)
      `);
      const payload = { ...entry, created_at };
      const info = insertStmt.run(payload);
      
      // Keep only last 200 total (as previous behavior)
      sqlite.prepare(`
        DELETE FROM history 
        WHERE id NOT IN (
          SELECT id FROM history ORDER BY created_at DESC LIMIT 200
        )
      `).run();
      
      return sqlite.prepare('SELECT * FROM history WHERE id = ?').get(info.lastInsertRowid);
    },
    deleteById: (id, userId) => {
      const result = sqlite.prepare('DELETE FROM history WHERE id = ? AND user_id = ?').run(id, userId);
      return result.changes > 0;
    },
    clearByUser: (userId) => {
      sqlite.prepare('DELETE FROM history WHERE user_id = ?').run(userId);
    },
    statsByUser: (userId) => {
      const rows = sqlite.prepare('SELECT type, COUNT(*) as count FROM history WHERE user_id = ? GROUP BY type').all(userId);
      const total = rows.reduce((sum, row) => sum + row.count, 0);
      return { total, byType: rows };
    },
  },

  // --- FAVORITES ---
  favorites: {
    findByUser: (userId) => {
      return sqlite.prepare('SELECT * FROM favorites WHERE user_id = ? ORDER BY created_at DESC').all(userId);
    },
    insert: (entry) => {
      const created_at = ts();
      const insertStmt = sqlite.prepare(`
        INSERT INTO favorites (id, user_id, type, name, emoji, color, material, desc, occasion, extra, created_at)
        VALUES (@id, @user_id, @type, @name, @emoji, @color, @material, @desc, @occasion, @extra, @created_at)
      `);
      const payload = { ...entry, created_at };
      insertStmt.run(payload);
      return sqlite.prepare('SELECT * FROM favorites WHERE id = ?').get(entry.id);
    },
    deleteById: (id, userId) => {
      const result = sqlite.prepare('DELETE FROM favorites WHERE id = ? AND user_id = ?').run(id, userId);
      return result.changes > 0;
    },
    clearByUser: (userId) => {
      sqlite.prepare('DELETE FROM favorites WHERE user_id = ?').run(userId);
    },
  },

  // --- SHARES ---
  shares: {
    findByToken: (token) => {
      return sqlite.prepare('SELECT * FROM shares WHERE token = ?').get(token) || null;
    },
    findByUser: (userId) => {
      return sqlite.prepare('SELECT * FROM shares WHERE user_id = ? ORDER BY created_at DESC').all(userId);
    },
    insert: (entry) => {
      const created_at = ts();
      const insertStmt = sqlite.prepare(`
        INSERT INTO shares (token, user_id, avatar_config, outfit_name, expires_at, created_at)
        VALUES (@token, @user_id, @avatar_config, @outfit_name, @expires_at, @created_at)
      `);
      const payload = { ...entry, created_at };
      insertStmt.run(payload);
      return sqlite.prepare('SELECT * FROM shares WHERE token = ?').get(entry.token);
    },
    deleteByToken: (token, userId) => {
      const result = sqlite.prepare('DELETE FROM shares WHERE token = ? AND user_id = ?').run(token, userId);
      return result.changes > 0;
    },
    deleteExpired: () => {
      const now = ts();
      sqlite.prepare('DELETE FROM shares WHERE expires_at IS NOT NULL AND expires_at <= ?').run(now);
    },
  },

  // --- UPLOADS ---
  uploads: {
    findByUser: (userId, limit = 10) => {
      return sqlite.prepare('SELECT * FROM uploads WHERE user_id = ? ORDER BY created_at DESC LIMIT ?').all(userId, limit);
    },
    insert: (entry) => {
      const created_at = ts();
      const insertStmt = sqlite.prepare(`
        INSERT INTO uploads (user_id, filename, skin_tone, face_shape, body_type, created_at)
        VALUES (@user_id, @filename, @skin_tone, @face_shape, @body_type, @created_at)
      `);
      const payload = { ...entry, created_at };
      const info = insertStmt.run(payload);
      return sqlite.prepare('SELECT * FROM uploads WHERE id = ?').get(info.lastInsertRowid);
    },
  },
};

console.log('✅ GlowFit DB (SQLite) ready at', DB_PATH);
module.exports = db;
