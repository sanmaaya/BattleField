const Team = require('../models/Team');
const Hackathon = require('../models/Hackathon');
const User = require('../models/User');

// Helper to check participant eligibility based on hackathon criteria
const checkEligibility = (user, hackathon) => {
  if (!hackathon.eligibility) return { eligible: true };
  
  const { maxGradYear, minCgpa, requiredSkills, collegeOnly } = hackathon.eligibility;
  const profile = user.profile || {};

  if (maxGradYear && profile.graduationYear && profile.graduationYear > maxGradYear) {
    return { eligible: false, reason: `This hackathon requires graduation year <= ${maxGradYear}` };
  }

  if (minCgpa && profile.cgpa && profile.cgpa < minCgpa) {
    return { eligible: false, reason: `Minimum CGPA of ${minCgpa} is required. Your profile has ${profile.cgpa}` };
  }

  if (collegeOnly && !profile.college) {
    return { eligible: false, reason: 'This hackathon is only open to college students. Please update your profile with your college name.' };
  }

  if (requiredSkills && requiredSkills.length > 0) {
    const userSkills = (profile.skills || []).map(s => s.toLowerCase());
    const hasRequiredSkill = requiredSkills.some(skill => userSkills.includes(skill.toLowerCase()));
    if (!hasRequiredSkill) {
      return { eligible: false, reason: `You must possess at least one of the following skills: ${requiredSkills.join(', ')}` };
    }
  }

  return { eligible: true };
};

// Helper to check if a user is already registered for a specific hackathon in any team
const checkUserRegistration = async (userId, hackathonId) => {
  const existingTeam = await Team.findOne({
    hackathon: hackathonId,
    $or: [{ leader: userId }, { members: userId }]
  });
  return !!existingTeam;
};

// @desc    Create a new team (registers creator as leader)
// @route   POST /api/teams
// @access  Private (Participant, Admin)
exports.createTeam = async (req, res) => {
  try {
    const { name, hackathonId } = req.body;

    if (!name || !hackathonId) {
      return res.status(400).json({
        success: false,
        error: 'Please enter all fields: name and hackathonId'
      });
    }

    // 1. Verify Hackathon exists and registration is open
    const hackathon = await Hackathon.findById(hackathonId);
    if (!hackathon) {
      return res.status(404).json({
        success: false,
        error: 'Hackathon not found'
      });
    }

    if (!hackathon.isRegistrationOpen) {
      return res.status(400).json({
        success: false,
        error: 'Registration for this hackathon is currently closed'
      });
    }

    // Check Eligibility
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ success: false, error: 'User not found' });
    }
    const eligibilityCheck = checkEligibility(user, hackathon);
    if (!eligibilityCheck.eligible) {
      return res.status(400).json({
        success: false,
        error: `Eligibility Check Failed: ${eligibilityCheck.reason}`
      });
    }

    // 2. Prevent user from creating multiple teams in the same hackathon
    const isRegistered = await checkUserRegistration(req.user.id, hackathonId);
    if (isRegistered) {
      return res.status(400).json({
        success: false,
        error: 'You are already registered for a team in this hackathon'
      });
    }

    // 3. Prevent duplicate team names inside this specific hackathon
    const nameExists = await Team.findOne({ hackathon: hackathonId, name });
    if (nameExists) {
      return res.status(400).json({
        success: false,
        error: 'A team with this name already exists in this hackathon'
      });
    }

    // 4. Random assignment of problem statement if configured
    let assignedProblem = '';
    if (hackathon.problemAssignmentMode === 'Random' && hackathon.problemStatements?.length > 0) {
      const randomIndex = Math.floor(Math.random() * hackathon.problemStatements.length);
      assignedProblem = hackathon.problemStatements[randomIndex].title;
    }

    // 5. Create team
    const team = new Team({
      name,
      hackathon: hackathonId,
      leader: req.user.id,
      members: [req.user.id],
      problemStatement: assignedProblem,
      entryFeePaid: hackathon.entryFee === 0 // Free hackathons are auto-paid
    });

    await team.save();


    return res.status(201).json({
      success: true,
      data: team
    });

  } catch (error) {
    console.error('Create Team Error:', error);
    return res.status(500).json({
      success: false,
      error: 'Server error creating team'
    });
  }
};

// @desc    Join an existing team via invite code
// @route   POST /api/teams/join
// @access  Private (Participant, Admin)
exports.joinTeam = async (req, res) => {
  try {
    const { inviteCode } = req.body;

    if (!inviteCode) {
      return res.status(400).json({
        success: false,
        error: 'Please provide an invite code'
      });
    }

    // 1. Verify team exists
    const team = await Team.findOne({ inviteCode: inviteCode.trim().toUpperCase() });
    if (!team) {
      return res.status(404).json({
        success: false,
        error: 'Invalid invite code. Team not found'
      });
    }

    // 2. Verify Hackathon registration is open
    const hackathon = await Hackathon.findById(team.hackathon);
    if (!hackathon.isRegistrationOpen) {
      return res.status(400).json({
        success: false,
        error: 'Registration for this hackathon is closed'
      });
    }

    // Check Eligibility
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ success: false, error: 'User not found' });
    }
    const eligibilityCheck = checkEligibility(user, hackathon);
    if (!eligibilityCheck.eligible) {
      return res.status(400).json({
        success: false,
        error: `Eligibility Check Failed: ${eligibilityCheck.reason}`
      });
    }

    // 3. Verify user is not already registered in this hackathon
    const isRegistered = await checkUserRegistration(req.user.id, team.hackathon);
    if (isRegistered) {
      return res.status(400).json({
        success: false,
        error: 'You are already registered for a team in this hackathon'
      });
    }

    // 4. Verify capacity constraints
    if (team.members.length >= hackathon.maxTeamSize) {
      return res.status(400).json({
        success: false,
        error: `This team has reached the maximum allowed limit of ${hackathon.maxTeamSize} members`
      });
    }

    // 5. Add user to members
    team.members.push(req.user.id);
    await team.save();

    return res.status(200).json({
      success: true,
      message: 'Successfully joined team',
      data: team
    });

  } catch (error) {
    console.error('Join Team Error:', error);
    return res.status(500).json({
      success: false,
      error: 'Server error joining team'
    });
  }
};

// @desc    Leave a team
// @route   POST /api/teams/:id/leave
// @access  Private (Participant, Admin)
exports.leaveTeam = async (req, res) => {
  try {
    const team = await Team.findById(req.params.id);

    if (!team) {
      return res.status(404).json({
        success: false,
        error: 'Team not found'
      });
    }

    // 1. Verify user is a member of this team
    if (!team.members.includes(req.user.id)) {
      return res.status(400).json({
        success: false,
        error: 'You are not a member of this team'
      });
    }

    // 2. Remove user from members list
    team.members = team.members.filter((memberId) => memberId.toString() !== req.user.id);

    // 3. Handle leader promotion/removal
    if (team.leader.toString() === req.user.id) {
      if (team.members.length > 0) {
        // Promote next member in list to leader
        team.leader = team.members[0];
      } else {
        // No members remaining: delete team completely
        await Team.findByIdAndDelete(req.params.id);
        return res.status(200).json({
          success: true,
          message: 'You left the team. Since you were the last member, the team was deleted'
        });
      }
    }

    await team.save();

    return res.status(200).json({
      success: true,
      message: 'Successfully left the team',
      data: team
    });

  } catch (error) {
    console.error('Leave Team Error:', error);
    return res.status(500).json({
      success: false,
      error: 'Server error leaving team'
    });
  }
};

// @desc    Get all teams logged-in user belongs to
// @route   GET /api/teams/my
// @access  Private (All Roles)
exports.getMyTeams = async (req, res) => {
  try {
    const teams = await Team.find({
      $or: [{ leader: req.user.id }, { members: req.user.id }]
    })
      .populate('hackathon', 'title startDate endDate theme isRegistrationOpen maxTeamSize minTeamSize')
      .populate('leader', 'name email')
      .populate('members', 'name email profile');

    return res.status(200).json({
      success: true,
      data: teams
    });

  } catch (error) {
    console.error('Get My Teams Error:', error);
    return res.status(500).json({
      success: false,
      error: 'Server error fetching your teams list'
    });
  }
};

// @desc    Get all registered teams for a specific hackathon
// @route   GET /api/teams/hackathon/:hackathonId
// @access  Private (Organizer, Admin)
exports.getTeamsByHackathon = async (req, res) => {
  try {
    const hackathon = await Hackathon.findById(req.params.hackathonId);
    
    if (!hackathon) {
      return res.status(404).json({
        success: false,
        error: 'Hackathon not found'
      });
    }

    // 1. Authorize: Only the Hackathon creator or Admin can view teams
    if (hackathon.organizer.toString() !== req.user.id && req.user.role !== 'Admin') {
      return res.status(403).json({
        success: false,
        error: 'You do not have permission to view registered teams for this hackathon'
      });
    }

    // 2. Fetch and populate teams
    const teams = await Team.find({ hackathon: req.params.hackathonId })
      .populate('leader', 'name email')
      .populate('members', 'name email profile');

    return res.status(200).json({
      success: true,
      count: teams.length,
      data: teams
    });

  } catch (error) {
    console.error('Get Hackathon Teams Error:', error);
    return res.status(500).json({
      success: false,
      error: 'Server error retrieving registered teams'
    });
  }
};

// @desc    Approve or Reject team registration status
// @route   PATCH /api/teams/:id/status
// @access  Private (Organizer, Admin)
exports.updateTeamStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!status || !['Approved', 'Rejected', 'Pending'].includes(status)) {
      return res.status(400).json({
        success: false,
        error: 'Please provide a valid status: Approved, Rejected, or Pending'
      });
    }

    // 1. Verify team exists and find related hackathon
    const team = await Team.findById(req.params.id);
    if (!team) {
      return res.status(404).json({
        success: false,
        error: 'Team not found'
      });
    }

    const hackathon = await Hackathon.findById(team.hackathon);

    // 2. Authorize: Only organizer of that hackathon or Admin can change status
    if (hackathon.organizer.toString() !== req.user.id && req.user.role !== 'Admin') {
      return res.status(403).json({
        success: false,
        error: 'You do not have permission to approve/reject registrations'
      });
    }

    // 3. Update team status
    team.status = status;
    await team.save();

    return res.status(200).json({
      success: true,
      data: team
    });

  } catch (error) {
    console.error('Update Team Status Error:', error);
    return res.status(500).json({
      success: false,
      error: 'Server error updating team status'
    });
  }
};

// @desc    Simulate entry fee payment for a team
// @route   POST /api/teams/:id/pay-entry-fee
// @access  Private (Participant)
exports.payEntryFee = async (req, res) => {
  try {
    const team = await Team.findById(req.params.id);

    if (!team) {
      return res.status(404).json({ success: false, error: 'Team not found' });
    }

    if (team.leader.toString() !== req.user.id) {
      return res.status(403).json({ success: false, error: 'Only the team leader can pay registration fees' });
    }

    team.entryFeePaid = true;
    team.status = 'Approved'; // Pay-to-confirm auto approves registration
    await team.save();

    return res.status(200).json({
      success: true,
      message: 'Simulated team entry fee paid successfully. Registration Confirmed!',
      data: team
    });
  } catch (error) {
    console.error('Pay Entry Fee Error:', error);
    return res.status(500).json({ success: false, error: 'Server error processing entry fee payment' });
  }
};

