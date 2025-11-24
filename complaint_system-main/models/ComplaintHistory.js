const db = require('../config/db');

class ComplaintHistory {
  static async create(historyData) {
    const { complaint_id, old_status, new_status, changed_by } = historyData;
    const [result] = await db.execute(
      'INSERT INTO complaint_history (complaint_id, old_status, new_status, changed_by) VALUES (?, ?, ?, ?)',
      [complaint_id, old_status, new_status, changed_by]
    );
    return result.insertId;
  }

  static async findByComplaintId(complaintId) {
    const [rows] = await db.execute(
      `SELECT ch.*, u.name as changed_by_name, u.role as changed_by_role
       FROM complaint_history ch
       JOIN users u ON ch.changed_by = u.id
       WHERE ch.complaint_id = ?
       ORDER BY ch.changed_at DESC`,
      [complaintId]
    );
    return rows;
  }

  static async getAll() {
    const [rows] = await db.execute(
      `SELECT ch.*, u.name as changed_by_name, u.role as changed_by_role, c.title as complaint_title
       FROM complaint_history ch
       JOIN users u ON ch.changed_by = u.id
       JOIN complaints c ON ch.complaint_id = c.id
       ORDER BY ch.changed_at DESC
       LIMIT 100`
    );
    return rows;
  }

  static async delete(historyId) {
    const [result] = await db.execute(
      'DELETE FROM complaint_history WHERE id = ?',
      [historyId]
    );
    return result.affectedRows;
  }
}

module.exports = ComplaintHistory;
