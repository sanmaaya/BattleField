const express = require('express');
const router = express.Router();
const {
  createHackathon,
  getHackathons,
  getHackathonById,

  updateHackathon,
  deleteHackathon,
  toggleRegistration,
  payPublishingFee
} = require('../controllers/hackathonController');
const { protect, authorize } = require('../middleware/authMiddleware');

// Public routes
router.get('/', getHackathons);
router.get('/:id', getHackathonById);

// Protected routes (Organizer and Admin access only)
router.post('/', protect, authorize('Organizer', 'Admin'), createHackathon);
router.put('/:id', protect, authorize('Organizer', 'Admin'), updateHackathon);
router.delete('/:id', protect, authorize('Organizer', 'Admin'), deleteHackathon);
router.patch('/:id/registration', protect, authorize('Organizer', 'Admin'), toggleRegistration);
router.post('/:id/pay-publishing-fee', protect, authorize('Organizer', 'Admin'), payPublishingFee);

module.exports = router;

