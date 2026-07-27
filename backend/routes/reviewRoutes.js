const express = require('express');
const router = express.Router();
const {
  createOrUpdateReview,
  getSubmissionReviews,
  getLeaderboard
} = require('../controllers/reviewController');
const { protect, authorize } = require('../middleware/authMiddleware');

// Public route to view leaderboard (registered users check ranks)
router.get('/leaderboard/:hackathonId', getLeaderboard);

// Protected evaluation endpoints
router.post('/', protect, authorize('Judge', 'Admin'), createOrUpdateReview);
router.get('/submission/:submissionId', protect, authorize('Organizer', 'Judge', 'Admin'), getSubmissionReviews);

module.exports = router;
