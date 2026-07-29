const Submission = require('../models/Submission');
const Team = require('../models/Team');
const Hackathon = require('../models/Hackathon');

// @desc    Submit a project
// @route   POST /api/submissions
// @access  Private (Participant)
exports.createSubmission = async (req, res) => {
  try {
    const {
      hackathonId,
      teamId,
      projectName,
      problemStatement,
      solution,
      description,
      githubUrl,
      liveDemoUrl,
      techStack,
      architecture,
      screenshots,
      demoVideo,
      presentationSlides,
      finalReportPdf,
      additionalResources,
      status
    } = req.body;

    if (!hackathonId || !teamId || !projectName || !problemStatement || !solution || !description || !githubUrl || !techStack) {
      return res.status(400).json({ success: false, error: 'Please enter all required fields' });
    }

    // 1. Verify Hackathon exists
    const hackathon = await Hackathon.findById(hackathonId);
    if (!hackathon) {
      return res.status(404).json({ success: false, error: 'Hackathon not found' });
    }

    // 2. Verify Team exists and user is a member/leader
    const team = await Team.findById(teamId);
    if (!team) {
      return res.status(404).json({ success: false, error: 'Team not found' });
    }

    if (!team.members.includes(req.user.id)) {
      return res.status(403).json({ success: false, error: 'You do not belong to this team' });
    }

    // 3. Create submission
    const submission = new Submission({
      projectName,
      problemStatement,
      solution,
      description,
      githubUrl,
      liveDemoUrl,
      techStack: Array.isArray(techStack) ? techStack : techStack.split(',').map(t => t.trim()),
      architecture: architecture || '',
      screenshots: screenshots || [],
      demoVideo: demoVideo || '',
      presentationSlides: presentationSlides || '',
      finalReportPdf: finalReportPdf || '',
      additionalResources: additionalResources || '',
      status: status || 'Submitted',
      team: teamId,
      hackathon: hackathonId,
      submittedBy: req.user.id
    });

    await submission.save();

    return res.status(201).json({
      success: true,
      data: submission
    });
  } catch (error) {
    console.error('Create Submission Error:', error);
    if (error.code === 11000) {
      return res.status(400).json({ success: false, error: 'This team has already submitted a project for this hackathon' });
    }
    return res.status(500).json({ success: false, error: 'Server error uploading project submission' });
  }
};

// @desc    Get submission by ID
// @route   GET /api/submissions/:id
// @access  Private (All authenticated)
exports.getSubmissionById = async (req, res) => {
  try {
    const submission = await Submission.findById(req.params.id)
      .populate('team', 'name members leader')
      .populate('hackathon', 'title endDate theme')
      .populate('submittedBy', 'name email');

    if (!submission) {
      return res.status(404).json({ success: false, error: 'Submission not found' });
    }

    return res.status(200).json({ success: true, data: submission });
  } catch (error) {
    console.error('Get Submission Error:', error);
    return res.status(500).json({ success: false, error: 'Server error retrieving submission' });
  }
};

// @desc    Update submission details
// @route   PUT /api/submissions/:id
// @access  Private (Participant)
exports.updateSubmission = async (req, res) => {
  try {
    const {
      projectName,
      problemStatement,
      solution,
      description,
      githubUrl,
      liveDemoUrl,
      techStack,
      architecture,
      screenshots,
      demoVideo,
      presentationSlides,
      finalReportPdf,
      additionalResources,
      status
    } = req.body;

    const submission = await Submission.findById(req.params.id);
    if (!submission) {
      return res.status(404).json({ success: false, error: 'Submission not found' });
    }

    // 1. Authorize: Only submitting user or team leader can edit
    const team = await Team.findById(submission.team);
    if (!team.members.includes(req.user.id)) {
      return res.status(403).json({ success: false, error: 'You are not authorized to update this submission' });
    }

    // 2. Prevent edits after hackathon ends
    const hackathon = await Hackathon.findById(submission.hackathon);
    if (new Date() > new Date(hackathon.endDate)) {
      return res.status(400).json({ success: false, error: 'Hackathon timeline has ended. Submissions are locked.' });
    }

    submission.projectName = projectName || submission.projectName;
    submission.problemStatement = problemStatement || submission.problemStatement;
    submission.solution = solution || submission.solution;
    submission.description = description || submission.description;
    submission.githubUrl = githubUrl || submission.githubUrl;
    submission.liveDemoUrl = liveDemoUrl || submission.liveDemoUrl;
    submission.architecture = architecture !== undefined ? architecture : submission.architecture;
    submission.screenshots = screenshots !== undefined ? screenshots : submission.screenshots;
    submission.demoVideo = demoVideo !== undefined ? demoVideo : submission.demoVideo;
    submission.presentationSlides = presentationSlides !== undefined ? presentationSlides : submission.presentationSlides;
    submission.finalReportPdf = finalReportPdf !== undefined ? finalReportPdf : submission.finalReportPdf;
    submission.additionalResources = additionalResources !== undefined ? additionalResources : submission.additionalResources;
    submission.status = status || submission.status;

    if (techStack) {
      submission.techStack = Array.isArray(techStack) ? techStack : techStack.split(',').map(t => t.trim());
    }

    await submission.save();

    return res.status(200).json({ success: true, data: submission });
  } catch (error) {
    console.error('Update Submission Error:', error);
    return res.status(500).json({ success: false, error: 'Server error updating submission' });
  }
};

// @desc    Get all submissions for a hackathon
// @route   GET /api/submissions/hackathon/:hackathonId
// @access  Private (Organizer, Judge, Admin, Participant)
exports.getHackathonSubmissions = async (req, res) => {
  try {
    const hackathon = await Hackathon.findById(req.params.hackathonId);
    if (!hackathon) {
      return res.status(404).json({ success: false, error: 'Hackathon not found' });
    }

    // Authorization: Must be organizer, Admin, Judge, or Participant
    const isJudge = hackathon.judges?.includes(req.user.id);
    const isOrganizer = hackathon.organizer.toString() === req.user.id;
    const isAdmin = req.user.role === 'Admin';
    const isParticipant = req.user.role === 'Participant';

    if (!isOrganizer && !isAdmin && !isJudge && !isParticipant) {
      return res.status(403).json({ success: false, error: 'You are not authorized to view these submissions' });
    }

    let submissions;
    if (isAdmin || isOrganizer || isJudge) {
      submissions = await Submission.find({ hackathon: req.params.hackathonId })
        .populate('team', 'name leader members')
        .populate('submittedBy', 'name email');
    } else {
      // Find teams for this participant in this hackathon
      const userTeams = await Team.find({ hackathon: req.params.hackathonId, members: req.user.id });
      const teamIds = userTeams.map(t => t._id);
      submissions = await Submission.find({ hackathon: req.params.hackathonId, team: { $in: teamIds } })
        .populate('team', 'name leader members')
        .populate('submittedBy', 'name email');
    }

    return res.status(200).json({ success: true, data: submissions });
  } catch (error) {
    console.error('Get Submissions Error:', error);
    return res.status(500).json({ success: false, error: 'Server error fetching submissions list' });
  }
};

// @desc    Update submission status
// @route   PATCH /api/submissions/:id/status
// @access  Private (Organizer, Admin)
exports.updateSubmissionStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!status || !['Pending', 'Under Review', 'Approved', 'Rejected'].includes(status)) {
      return res.status(400).json({ success: false, error: 'Please provide a valid status' });
    }

    const submission = await Submission.findById(req.params.id);
    if (!submission) {
      return res.status(404).json({ success: false, error: 'Submission not found' });
    }

    const hackathon = await Hackathon.findById(submission.hackathon);
    if (hackathon.organizer.toString() !== req.user.id && req.user.role !== 'Admin') {
      return res.status(403).json({ success: false, error: 'Only event organizers can approve/reject projects' });
    }

    submission.status = status;
    await submission.save();

    return res.status(200).json({ success: true, data: submission });
  } catch (error) {
    console.error('Update Status Error:', error);
    return res.status(500).json({ success: false, error: 'Server error updating submission status' });
  }
};
