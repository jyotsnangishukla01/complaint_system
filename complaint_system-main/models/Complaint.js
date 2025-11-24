const db = require('../config/db');

class Complaint {
  static async create(complaintData) {
    const { student_id, category, title, description, priority, image_path } = complaintData;
    const [result] = await db.execute(
      'INSERT INTO complaints (student_id, category, title, description, priority, image_path) VALUES (?, ?, ?, ?, ?, ?)',
      [student_id, category, title, description, priority || 'medium', image_path || null]
    );
    return result.insertId;
  }

  static async findById(id) {
    const [rows] = await db.execute(
      `SELECT c.*, u.name as student_name, u.email as student_email
       FROM complaints c
       JOIN users u ON c.student_id = u.id
       WHERE c.id = ?`,
      [id]
    );
    return rows[0];
  }

  static async findByStudentId(studentId, filters = {}) {
    let query = `SELECT * FROM complaints WHERE student_id = ?`;
    const params = [studentId];

    if (filters.status) {
      query += ` AND status = ?`;
      params.push(filters.status);
    }

    if (filters.category) {
      query += ` AND category = ?`;
      params.push(filters.category);
    }

    query += ` ORDER BY created_at DESC`;

    const [rows] = await db.execute(query, params);
    return rows;
  }

  static async getAll(filters = {}) {
    let query = `SELECT c.*, u.name as student_name, u.email as student_email
                 FROM complaints c
                 JOIN users u ON c.student_id = u.id
                 WHERE 1=1`;
    const params = [];

    if (filters.status) {
      query += ` AND c.status = ?`;
      params.push(filters.status);
    }

    if (filters.category) {
      query += ` AND c.category = ?`;
      params.push(filters.category);
    }

    if (filters.priority) {
      query += ` AND c.priority = ?`;
      params.push(filters.priority);
    }

    if (filters.student_id) {
      query += ` AND c.student_id = ?`;
      params.push(filters.student_id);
    }

    query += ` ORDER BY c.created_at DESC`;

    const [rows] = await db.execute(query, params);
    return rows;
  }

  static async updateStatus(complaintId, status, admin_remark, adminId) {
    const complaint = await this.findById(complaintId);
    if (!complaint) {
      throw new Error('Complaint not found');
    }

    const [result] = await db.execute(
      'UPDATE complaints SET status = ?, admin_remark = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
      [status, admin_remark, complaintId]
    );

    if (complaint.status !== status) {
      await db.execute(
        'INSERT INTO complaint_history (complaint_id, old_status, new_status, changed_by) VALUES (?, ?, ?, ?)',
        [complaintId, complaint.status, status, adminId]
      );
    }

    return result.affectedRows;
  }

  static async update(complaintId, updateData) {
    const { category, title, description, priority } = updateData;
    const [result] = await db.execute(
      'UPDATE complaints SET category = ?, title = ?, description = ?, priority = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
      [category, title, description, priority, complaintId]
    );
    return result.affectedRows;
  }

  static async delete(complaintId) {
    const [result] = await db.execute(
      'DELETE FROM complaints WHERE id = ?',
      [complaintId]
    );
    return result.affectedRows;
  }

  static async getStatistics(studentId = null) {
    let query = `
      SELECT
        COUNT(*) as total,
        SUM(CASE WHEN status = 'pending' THEN 1 ELSE 0 END) as pending,
        SUM(CASE WHEN status = 'in_progress' THEN 1 ELSE 0 END) as in_progress,
        SUM(CASE WHEN status = 'resolved' THEN 1 ELSE 0 END) as resolved
      FROM complaints
    `;

    const params = [];
    if (studentId) {
      query += ` WHERE student_id = ?`;
      params.push(studentId);
    }

    const [rows] = await db.execute(query, params);
    return rows[0];
  }

  static async getCategories() {
    const [rows] = await db.execute(
      'SELECT DISTINCT category FROM complaints ORDER BY category'
    );
    return rows.map(row => row.category);
  }
}

module.exports = Complaint;
