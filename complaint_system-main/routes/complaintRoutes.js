const express = require('express');
const router = express.Router();
const ComplaintController = require('../controllers/complaintController');
const { authenticateToken, isStudent, isAdmin, isStudentOrAdmin } = require('../middleware/auth');
const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'public/images/');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'complaint-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png|gif/;
  const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = allowedTypes.test(file.mimetype);

  if (mimetype && extname) {
    return cb(null, true);
  } else {
    cb(new Error('Only image files are allowed!'));
  }
};

const upload = multer({
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: fileFilter
});

router.post('/complaints', authenticateToken, isStudent, upload.single('image'), ComplaintController.createComplaint);
router.get('/complaints/my', authenticateToken, isStudent, ComplaintController.getStudentComplaints);
router.get('/complaints', authenticateToken, isStudentOrAdmin, ComplaintController.getAllComplaints);
router.get('/complaints/:id', authenticateToken, isStudentOrAdmin, ComplaintController.getComplaintById);
router.put('/complaints/:id/status', authenticateToken, isAdmin, ComplaintController.updateComplaintStatus);
router.put('/complaints/:id', authenticateToken, isStudent, ComplaintController.updateComplaint);
router.delete('/complaints/:id', authenticateToken, isStudent, ComplaintController.deleteComplaint);
router.get('/categories', authenticateToken, ComplaintController.getCategories);

module.exports = router;
