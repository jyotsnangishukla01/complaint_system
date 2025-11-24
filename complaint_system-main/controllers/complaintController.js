const Complaint = require('../models/Complaint');
const ComplaintHistory = require('../models/ComplaintHistory');

class ComplaintController {
  static async createComplaint(req, res) {
    try {
      const { category, title, description, priority } = req.body;
      const student_id = req.user.id;

      if (!category || !title || !description) {
        return res.status(400).json({ error: 'Category, title, and description are required.' });
      }

      const image_path = req.file ? `/images/${req.file.filename}` : null;

      const complaintId = await Complaint.create({
        student_id,
        category,
        title,
        description,
        priority: priority || 'medium',
        image_path
      });

      res.status(201).json({
        message: 'Complaint submitted successfully.',
        complaintId
      });
    } catch (error) {
      console.error('Create complaint error:', error);
      res.status(500).json({ error: 'Internal server error.' });
    }
  }

  static async getStudentComplaints(req, res) {
    try {
      const student_id = req.user.id;
      const { status, category } = req.query;

      const filters = {};
      if (status) filters.status = status;
      if (category) filters.category = category;

      const complaints = await Complaint.findByStudentId(student_id, filters);
      const statistics = await Complaint.getStatistics(student_id);

      res.json({ complaints, statistics });
    } catch (error) {
      console.error('Get student complaints error:', error);
      res.status(500).json({ error: 'Internal server error.' });
    }
  }

  static async getAllComplaints(req, res) {
    try {
      const { status, category, priority, student_id } = req.query;

      const filters = {};
      if (status) filters.status = status;
      if (category) filters.category = category;
      if (priority) filters.priority = priority;
      if (student_id) filters.student_id = student_id;

      const complaints = await Complaint.getAll(filters);
      const statistics = await Complaint.getStatistics();

      res.json({ complaints, statistics });
    } catch (error) {
      console.error('Get all complaints error:', error);
      res.status(500).json({ error: 'Internal server error.' });
    }
  }

  static async getComplaintById(req, res) {
    try {
      const { id } = req.params;
      const complaint = await Complaint.findById(id);

      if (!complaint) {
        return res.status(404).json({ error: 'Complaint not found.' });
      }

      if (req.user.role === 'student' && complaint.student_id !== req.user.id) {
        return res.status(403).json({ error: 'Access denied.' });
      }

      const history = await ComplaintHistory.findByComplaintId(id);

      res.json({ complaint, history });
    } catch (error) {
      console.error('Get complaint by ID error:', error);
      res.status(500).json({ error: 'Internal server error.' });
    }
  }

  static async updateComplaintStatus(req, res) {
    try {
      const { id } = req.params;
      const { status, admin_remark } = req.body;

      if (!status) {
        return res.status(400).json({ error: 'Status is required.' });
      }

      if (!['pending', 'in_progress', 'resolved'].includes(status)) {
        return res.status(400).json({ error: 'Invalid status value.' });
      }

      await Complaint.updateStatus(id, status, admin_remark || null, req.user.id);

      res.json({ message: 'Complaint status updated successfully.' });
    } catch (error) {
      console.error('Update complaint status error:', error);
      res.status(500).json({ error: error.message || 'Internal server error.' });
    }
  }

  static async updateComplaint(req, res) {
    try {
      const { id } = req.params;
      const { category, title, description, priority } = req.body;
      const student_id = req.user.id;

      const complaint = await Complaint.findById(id);

      if (!complaint) {
        return res.status(404).json({ error: 'Complaint not found.' });
      }

      if (complaint.student_id !== student_id) {
        return res.status(403).json({ error: 'Access denied.' });
      }

      if (complaint.status !== 'pending') {
        return res.status(400).json({ error: 'Can only update pending complaints.' });
      }

      await Complaint.update(id, {
        category: category || complaint.category,
        title: title || complaint.title,
        description: description || complaint.description,
        priority: priority || complaint.priority
      });

      res.json({ message: 'Complaint updated successfully.' });
    } catch (error) {
      console.error('Update complaint error:', error);
      res.status(500).json({ error: 'Internal server error.' });
    }
  }

  static async deleteComplaint(req, res) {
    try {
      const { id } = req.params;
      const student_id = req.user.id;

      const complaint = await Complaint.findById(id);

      if (!complaint) {
        return res.status(404).json({ error: 'Complaint not found.' });
      }

      if (complaint.student_id !== student_id) {
        return res.status(403).json({ error: 'Access denied.' });
      }

      if (complaint.status !== 'pending') {
        return res.status(400).json({ error: 'Can only delete pending complaints.' });
      }

      await Complaint.delete(id);

      res.json({ message: 'Complaint deleted successfully.' });
    } catch (error) {
      console.error('Delete complaint error:', error);
      res.status(500).json({ error: 'Internal server error.' });
    }
  }

  static async getCategories(req, res) {
    try {
      const categories = await Complaint.getCategories();
      res.json({ categories });
    } catch (error) {
      console.error('Get categories error:', error);
      res.status(500).json({ error: 'Internal server error.' });
    }
  }
}

module.exports = ComplaintController;
