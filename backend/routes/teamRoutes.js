const express = require('express');
const router = express.Router();
const {
  createTeam,
  joinTeam,
  leaveTeam,
  getMyTeams,
  getTeamsByHackathon,
  updateTeamStatus,
  payEntryFee
} = require('../controllers/teamController');
const { protect } = require('../middleware/authMiddleware');

// All team routes require authentication
router.use(protect);

router.post('/', createTeam);
router.post('/join', joinTeam);
router.post('/:id/leave', leaveTeam);
router.get('/my', getMyTeams);
router.get('/hackathon/:hackathonId', getTeamsByHackathon);
router.patch('/:id/status', updateTeamStatus);
router.post('/:id/pay-entry-fee', payEntryFee);

module.exports = router;

