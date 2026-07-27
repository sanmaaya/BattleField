const express = require('express');
const router = express.Router();
const {
  createSubmission,
  getSubmissionById,
  updateSubmission,
  getHackathonSubmissions,
  updateSubmissionStatus
} = require('../controllers/submissionController');
const { protect, authorize } = require('../middleware/authMiddleware');

// All submission routes require authentication
router.use(protect);

router.post('/', createSubmission);
router.get('/:id', getSubmissionById);
router.put('/:id', updateSubmission);
router.get('/hackathon/:hackathonId', getHackathonSubmissions);
router.patch('/:id/status', authorize('Organizer', 'Admin'), updateSubmissionStatus);

module.exports = router;
