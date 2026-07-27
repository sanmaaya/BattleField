const express = require('express');
const router = express.Router();
const {
  createTeam,
  joinTeam,
  leaveTeam,
  getMyTeams,
  getTeamsByHackathon,
  updateTeamStatus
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

module.exports = router;
