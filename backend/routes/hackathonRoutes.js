const express = require('express');
const router = express.Router();
const {
  createHackathon,
  getHackathons,
  getHackathonById,
  updateHackathon,
  deleteHackathon,
  toggleRegistration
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

module.exports = router;
