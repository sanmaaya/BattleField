const User = require('../models/User');
const generateToken = require('../utils/generateToken');

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
exports.register = async (req, res) => {
  try {
    const { name, email, password, role, profile, organization } = req.body;


    // 1. Basic validation
    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        error: 'Please enter all required fields: name, email, password'
      });
    }

    // 2. Check if user already exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({
        success: false,
        error: 'A user with this email address already exists'
      });
    }

    const userRole = role || 'Participant';
    const isApproved = userRole !== 'Organizer'; // Participants and Judges are approved instantly

    // 4. Create the new user
    const user = await User.create({
      name,
      email,
      password,
      role: userRole,
      isApproved,
      organization: userRole === 'Organizer' ? organization : {},
      profile: profile || {}
    });


    // 5. Send response with JWT token
    return res.status(201).json({
      success: true,
      data: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        profile: user.profile,
        token: generateToken(user._id)
      }
    });

  } catch (error) {
    console.error('Registration Error:', error);
    
    // Mongoose Validation Error
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((val) => val.message);
      return res.status(400).json({
        success: false,
        error: messages.join(', ')
      });
    }

    return res.status(500).json({
      success: false,
      error: 'Server error during user registration'
    });
  }
};

// @desc    Authenticate user & get token
// @route   POST /api/auth/login
// @access  Public
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1. Validate inputs
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        error: 'Please provide both email and password'
      });
    }

    // 2. Find user by email and explicitly select password field
    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      return res.status(401).json({
        success: false,
        error: 'Invalid credentials'
      });
    }

    if (user.isBlocked) {
      return res.status(403).json({
        success: false,
        error: 'Your account has been suspended. Please contact the administrator.'
      });
    }

    if (user.role === 'Organizer' && !user.isApproved) {
      return res.status(403).json({
        success: false,
        error: 'Your organizer application is pending Administrator approval.'
      });
    }


    // 3. Verify password using schema method
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        error: 'Invalid credentials'
      });
    }


    // 4. Send response with JWT token
    return res.status(200).json({
      success: true,
      data: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        profile: user.profile,
        token: generateToken(user._id)
      }
    });

  } catch (error) {
    console.error('Login Error:', error);
    return res.status(500).json({
      success: false,
      error: 'Server error during user authentication'
    });
  }
};

// @desc    Get current user profile
// @route   GET /api/auth/me
// @access  Private
exports.getMe = async (req, res) => {
  try {
    // req.user is set by the protect middleware
    const user = await User.findById(req.user.id);
    
    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'User not found'
      });
    }

    return res.status(200).json({
      success: true,
      data: user
    });
  } catch (error) {
    console.error('Get Me Profile Error:', error);
    return res.status(500).json({
      success: false,
      error: 'Server error fetching user profile'
    });
  }
};

// @desc    Get all users (Admin only)
// @route   GET /api/auth/users
// @access  Private (Admin)
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find({});
    return res.status(200).json({ success: true, data: users });
  } catch (error) {
    console.error('Get All Users Error:', error);
    return res.status(500).json({ success: false, error: 'Server error fetching users list' });
  }
};

// @desc    Update user role (Admin only)
// @route   PATCH /api/auth/users/:id/role
// @access  Private (Admin)
exports.updateUserRole = async (req, res) => {
  try {
    const { role } = req.body;
    if (!role || !['Admin', 'Organizer', 'Participant', 'Judge'].includes(role)) {
      return res.status(400).json({ success: false, error: 'Please enter a valid role' });
    }

    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ success: false, error: 'User not found' });
    }

    user.role = role;
    await user.save();

    return res.status(200).json({ success: true, data: user });
  } catch (error) {
    console.error('Update Role Error:', error);
    return res.status(500).json({ success: false, error: 'Server error updating user role' });
  }
};

// @desc    Toggle block/unblock user (Admin only)
// @route   PATCH /api/auth/users/:id/block
// @access  Private (Admin)
exports.toggleBlockUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ success: false, error: 'User not found' });
    }

    user.isBlocked = !user.isBlocked;
    await user.save();

    return res.status(200).json({ success: true, data: user });
  } catch (error) {
    console.error('Toggle Block User Error:', error);
    return res.status(500).json({ success: false, error: 'Server error updating user status' });
  }
};

// @desc    Update user profile fields
// @route   PUT /api/auth/profile
// @access  Private
exports.updateProfile = async (req, res) => {
  try {
    const {
      name,
      bio,
      skills,
      github,
      phoneNumber,
      linkedin,
      college,
      avatar,
      degree,
      branch,
      graduationYear,
      experience,
      resumeUrl,
      portfolioUrl,
      certificates,
      projects
    } = req.body;

    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ success: false, error: 'User not found' });
    }

    user.name = name || user.name;
    user.profile.bio = bio !== undefined ? bio : user.profile.bio;
    user.profile.github = github !== undefined ? github : user.profile.github;
    user.profile.phoneNumber = phoneNumber !== undefined ? phoneNumber : user.profile.phoneNumber;
    user.profile.linkedin = linkedin !== undefined ? linkedin : user.profile.linkedin;
    user.profile.college = college !== undefined ? college : user.profile.college;
    user.profile.avatar = avatar !== undefined ? avatar : user.profile.avatar;
    user.profile.degree = degree !== undefined ? degree : user.profile.degree;
    user.profile.branch = branch !== undefined ? branch : user.profile.branch;
    user.profile.graduationYear = graduationYear !== undefined ? graduationYear : user.profile.graduationYear;
    user.profile.experience = experience !== undefined ? experience : user.profile.experience;
    user.profile.resumeUrl = resumeUrl !== undefined ? resumeUrl : user.profile.resumeUrl;
    user.profile.portfolioUrl = portfolioUrl !== undefined ? portfolioUrl : user.profile.portfolioUrl;

    if (skills) {
      user.profile.skills = Array.isArray(skills) ? skills : skills.split(',').map(s => s.trim());
    }

    if (certificates) {
      user.profile.certificates = certificates;
    }

    if (projects) {
      user.profile.projects = projects;
    }

    await user.save();

    return res.status(200).json({ success: true, data: user });
  } catch (error) {
    console.error('Update Profile Error:', error);
    return res.status(500).json({ success: false, error: 'Server error updating profile' });
  }
};

// @desc    Get complete platform statistics (Admin only)
// @route   GET /api/auth/stats
// @access  Private (Admin)
exports.getPlatformStats = async (req, res) => {
  try {
    const User = require('../models/User');
    const Hackathon = require('../models/Hackathon');
    const Team = require('../models/Team');
    const Submission = require('../models/Submission');
    const Review = require('../models/Review');

    const totalUsers = await User.countDocuments({});
    const participantsCount = await User.countDocuments({ role: 'Participant' });
    const organizersCount = await User.countDocuments({ role: 'Organizer' });
    const judgesCount = await User.countDocuments({ role: 'Judge' });

    const totalHackathons = await Hackathon.countDocuments({});
    const activeHackathons = await Hackathon.countDocuments({ status: { $in: ['Upcoming', 'Ongoing'] }, isDraft: false });
    const completedHackathons = await Hackathon.countDocuments({ status: 'Completed' });
    const draftHackathons = await Hackathon.countDocuments({ isDraft: true });

    const totalTeams = await Team.countDocuments({});
    const totalSubmissions = await Submission.countDocuments({});
    const totalReviews = await Review.countDocuments({});

    const pendingTeams = await Team.countDocuments({ status: 'Pending' });
    const approvedTeams = await Team.countDocuments({ status: 'Approved' });
    const rejectedTeams = await Team.countDocuments({ status: 'Rejected' });

    const pendingOrganizerRequests = await User.countDocuments({ role: 'Organizer', isApproved: false });

    // Calculate simulated and real revenue
    // 1. Flat platform publishing fee for each non-draft hackathon (e.g. $99)
    const publishedHackathonsCount = await Hackathon.countDocuments({ publishingFeePaid: true });
    const platformPublishingRevenue = publishedHackathonsCount * 99;

    // 2. Sum entry fee from all paid, confirmed participant teams
    const paidTeams = await Team.find({ entryFeePaid: true }).populate('hackathon');
    let teamRegistrationRevenue = 0;
    paidTeams.forEach(t => {
      if (t.hackathon && t.hackathon.entryFee) {
        teamRegistrationRevenue += t.hackathon.entryFee;
      }
    });

    const totalRevenue = platformPublishingRevenue + teamRegistrationRevenue;

    return res.status(200).json({
      success: true,
      data: {
        totalUsers,
        participants: participantsCount,
        organizers: organizersCount,
        judges: judgesCount,
        totalHackathons,
        activeHackathons,
        completedHackathons,
        draftHackathons,
        totalTeams,
        totalSubmissions,
        totalReviews,
        teamsStats: {
          pending: pendingTeams,
          approved: approvedTeams,
          rejected: rejectedTeams
        },
        pendingOrganizerRequests,
        revenue: totalRevenue,
        platformPublishingRevenue,
        teamRegistrationRevenue
      }
    });
  } catch (error) {
    console.error('Get Platform Stats Error:', error);
    return res.status(500).json({ success: false, error: 'Server error compiling dashboard analytics' });
  }
};

// @desc    Approve/Reject Organizer registration status (Admin only)
// @route   PATCH /api/auth/users/:id/approve
// @access  Private (Admin)
exports.approveOrganizer = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ success: false, error: 'User not found' });
    }

    if (user.role !== 'Organizer') {
      return res.status(400).json({ success: false, error: 'User is not an Organizer' });
    }

    user.isApproved = !user.isApproved;
    await user.save();

    return res.status(200).json({ success: true, data: user });
  } catch (error) {
    console.error('Approve Organizer Error:', error);
    return res.status(500).json({ success: false, error: 'Server error updating organizer approval status' });
  }
};


