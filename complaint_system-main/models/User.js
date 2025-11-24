const db = require('../config/db');

class User {
  static async create(userData) {
    const { name, email, password_hash, role } = userData;
    const [result] = await db.execute(
      'INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)',
      [name, email, password_hash, role]
    );
    return result.insertId;
  }

  static async findByEmail(email) {
    const [rows] = await db.execute(
      'SELECT * FROM users WHERE email = ?',
      [email]
    );
    return rows[0];
  }

  static async findById(id) {
    const [rows] = await db.execute(
      'SELECT id, name, email, role, created_at FROM users WHERE id = ?',
      [id]
    );
    return rows[0];
  }

  static async getAll() {
    const [rows] = await db.execute(
      'SELECT id, name, email, role, created_at FROM users ORDER BY created_at DESC'
    );
    return rows;
  }

  static async updatePassword(userId, password_hash) {
    const [result] = await db.execute(
      'UPDATE users SET password_hash = ? WHERE id = ?',
      [password_hash, userId]
    );
    return result.affectedRows;
  }

  static async delete(userId) {
    const [result] = await db.execute(
      'DELETE FROM users WHERE id = ?',
      [userId]
    );
    return result.affectedRows;
  }
}

module.exports = User;
