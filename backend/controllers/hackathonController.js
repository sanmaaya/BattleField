const Hackathon = require('../models/Hackathon');

// @desc    Create a new hackathon
// @route   POST /api/hackathons
// @access  Private (Organizer, Admin)
exports.createHackathon = async (req, res) => {
  try {
    const {
      title,
      description,
      theme,
      startDate,
      endDate,
      registrationDeadline,
      mode,
      location,
      minTeamSize,
      maxTeamSize,
      judgingCriteria,
      judges,
      entryFee,
      problemStatements,
      problemAssignmentMode,
      isDraft,
      banner,
      sponsors,
      eligibility,
      rules,
      resources,
      timeline
    } = req.body;

    // 1. Double check dates hierarchy validation
    const regDeadlineDate = new Date(registrationDeadline);
    const startEventDate = new Date(startDate);
    const endEventDate = new Date(endDate);

    if (startEventDate >= endEventDate) {
      return res.status(400).json({
        success: false,
        error: 'Start date must be before the end date'
      });
    }

    if (regDeadlineDate > startEventDate) {
      return res.status(400).json({
        success: false,
        error: 'Registration deadline cannot be after the hackathon start date'
      });
    }

    // 2. Build the hackathon document
    const hackathon = new Hackathon({
      title,
      description,
      theme,
      startDate,
      endDate,
      registrationDeadline,
      mode,
      location,
      minTeamSize,
      maxTeamSize,
      judgingCriteria,
      judges,
      entryFee: entryFee || 0,
      problemStatements: problemStatements || [],
      problemAssignmentMode: problemAssignmentMode || 'Manual',
      isDraft: isDraft !== undefined ? isDraft : true,
      organizer: req.user.id, // Captured from protect middleware
      banner: banner || '',
      sponsors: sponsors || [],
      eligibility: eligibility || {},
      rules: rules || '',
      resources: resources || '',
      timeline: timeline || ''
    });


    // 3. Save to database
    await hackathon.save();

    return res.status(201).json({
      success: true,
      data: hackathon
    });

  } catch (error) {
    console.error('Create Hackathon Error:', error);
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((val) => val.message);
      return res.status(400).json({
        success: false,
        error: messages.join(', ')
      });
    }
    return res.status(500).json({
      success: false,
      error: 'Server error creating hackathon event'
    });
  }
};

// @desc    Get all hackathons (with search and filters)
// @route   GET /api/hackathons
// @access  Public
exports.getHackathons = async (req, res) => {
  try {
    const { search, status, mode, registration, theme, organizer } = req.query;
    let query = {};

    // 1. Full-text search regex
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { theme: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    // 2. Direct filters
    if (status) {
      query.status = status;
    }
    if (mode) {
      query.mode = mode;
    }
    if (theme) {
      query.theme = { $regex: theme, $options: 'i' };
    }
    if (registration) {
      query.isRegistrationOpen = registration === 'open';
    }
    if (organizer) {
      query.organizer = organizer;
    }

    // 3. Only show published (non-draft) hackathons to public catalog
    //    Organizer console fetches all (including drafts) via direct API calls
    const showDrafts = req.query.includeDrafts === 'true';
    if (!showDrafts) {
      query.isDraft = false;
      query.publishingFeePaid = true;
    }

    // 4. Query records, sorted by closest upcoming start date
    const hackathons = await Hackathon.find(query)
      .populate('organizer', 'name email organization')
      .sort({ startDate: 1 });


    return res.status(200).json({
      success: true,
      count: hackathons.length,
      data: hackathons
    });

  } catch (error) {
    console.error('Get Hackathons Error:', error);
    return res.status(500).json({
      success: false,
      error: 'Server error fetching hackathons list'
    });
  }
};

// @desc    Get single hackathon details
// @route   GET /api/hackathons/:id
// @access  Public
exports.getHackathonById = async (req, res) => {
  try {
    const hackathon = await Hackathon.findById(req.params.id)
      .populate('organizer', 'name email')
      .populate('judges', 'name email profile');

    if (!hackathon) {
      return res.status(404).json({
        success: false,
        error: 'Hackathon event not found'
      });
    }

    return res.status(200).json({
      success: true,
      data: hackathon
    });

  } catch (error) {
    console.error('Get Hackathon Details Error:', error);
    if (error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        error: 'Invalid hackathon ID format'
      });
    }
    return res.status(500).json({
      success: false,
      error: 'Server error retrieving hackathon details'
    });
  }
};

// @desc    Update hackathon details
// @route   PUT /api/hackathons/:id
// @access  Private (Organizer, Admin)
exports.updateHackathon = async (req, res) => {
  try {
    let hackathon = await Hackathon.findById(req.params.id);

    if (!hackathon) {
      return res.status(404).json({
        success: false,
        error: 'Hackathon event not found'
      });
    }

    // 1. Authorize: Check if logged-in user is the organizer or Admin
    if (hackathon.organizer.toString() !== req.user.id && req.user.role !== 'Admin') {
      return res.status(403).json({
        success: false,
        error: 'You do not have permission to edit this hackathon'
      });
    }

    // 2. Validate dates if they are being updated
    const { startDate, endDate, registrationDeadline } = req.body;
    const startEventDate = startDate ? new Date(startDate) : new Date(hackathon.startDate);
    const endEventDate = endDate ? new Date(endDate) : new Date(hackathon.endDate);
    const regDeadlineDate = registrationDeadline ? new Date(registrationDeadline) : new Date(hackathon.registrationDeadline);

    if (startEventDate >= endEventDate) {
      return res.status(400).json({
        success: false,
        error: 'Start date must be before the end date'
      });
    }

    if (regDeadlineDate > startEventDate) {
      return res.status(400).json({
        success: false,
        error: 'Registration deadline cannot be after the hackathon start date'
      });
    }

    // 3. Perform update (using runValidators to trigger schema validation)
    hackathon = await Hackathon.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    // Save triggers the status updates pre-save hook
    await hackathon.save();

    return res.status(200).json({
      success: true,
      data: hackathon
    });

  } catch (error) {
    console.error('Update Hackathon Error:', error);
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((val) => val.message);
      return res.status(400).json({
        success: false,
        error: messages.join(', ')
      });
    }
    return res.status(500).json({
      success: false,
      error: 'Server error updating hackathon details'
    });
  }
};

// @desc    Delete a hackathon
// @route   DELETE /api/hackathons/:id
// @access  Private (Organizer, Admin)
exports.deleteHackathon = async (req, res) => {
  try {
    const hackathon = await Hackathon.findById(req.params.id);

    if (!hackathon) {
      return res.status(404).json({
        success: false,
        error: 'Hackathon event not found'
      });
    }

    // Authorize: Check if logged-in user is organizer or Admin
    if (hackathon.organizer.toString() !== req.user.id && req.user.role !== 'Admin') {
      return res.status(403).json({
        success: false,
        error: 'You do not have permission to delete this hackathon'
      });
    }

    await Hackathon.findByIdAndDelete(req.params.id);

    return res.status(200).json({
      success: true,
      message: 'Hackathon deleted successfully'
    });

  } catch (error) {
    console.error('Delete Hackathon Error:', error);
    return res.status(500).json({
      success: false,
      error: 'Server error deleting hackathon event'
    });
  }
};

// @desc    Toggle hackathon registration open/closed status
// @route   PATCH /api/hackathons/:id/registration
// @access  Private (Organizer, Admin)
exports.toggleRegistration = async (req, res) => {
  try {
    const hackathon = await Hackathon.findById(req.params.id);

    if (!hackathon) {
      return res.status(404).json({
        success: false,
        error: 'Hackathon event not found'
      });
    }

    // Authorize: Check if logged-in user is organizer or Admin
    if (hackathon.organizer.toString() !== req.user.id && req.user.role !== 'Admin') {
      return res.status(403).json({
        success: false,
        error: 'You do not have permission to update registration settings'
      });
    }

    hackathon.isRegistrationOpen = !hackathon.isRegistrationOpen;
    await hackathon.save();

    return res.status(200).json({
      success: true,
      data: hackathon
    });

  } catch (error) {
    console.error('Toggle Registration Status Error:', error);
    return res.status(500).json({
      success: false,
      error: 'Server error modifying registration settings'
    });
  }
};

// @desc    Simulate payment of platform publishing fee for a hackathon
// @route   POST /api/hackathons/:id/pay-publishing-fee
// @access  Private (Organizer, Admin)
exports.payPublishingFee = async (req, res) => {
  try {
    const hackathon = await Hackathon.findById(req.params.id);

    if (!hackathon) {
      return res.status(404).json({ success: false, error: 'Hackathon event not found' });
    }

    if (hackathon.organizer.toString() !== req.user.id && req.user.role !== 'Admin') {
      return res.status(403).json({ success: false, error: 'You do not own this hackathon draft' });
    }

    hackathon.publishingFeePaid = true;
    hackathon.isDraft = false; // Moves it out of draft status so it goes live!
    await hackathon.save();

    return res.status(200).json({
      success: true,
      message: 'Simulated platform publishing fee paid successfully. Your hackathon is now LIVE!',
      data: hackathon
    });
  } catch (error) {
    console.error('Pay Publishing Fee Error:', error);
    return res.status(500).json({ success: false, error: 'Server error processing publishing fee payment' });
  }
};

