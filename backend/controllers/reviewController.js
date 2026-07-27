const Review = require('../models/Review');
const Submission = require('../models/Submission');
const Hackathon = require('../models/Hackathon');

// @desc    Evaluate / Grade a submission
// @route   POST /api/reviews
// @access  Private (Judge, Admin)
exports.createOrUpdateReview = async (req, res) => {
  try {
    const { submissionId, scores, feedback } = req.body;

    if (!submissionId || !scores || !feedback) {
      return res.status(400).json({ success: false, error: 'Please enter scores and feedback comments' });
    }

    // 1. Verify Submission exists
    const submission = await Submission.findById(submissionId);
    if (!submission) {
      return res.status(404).json({ success: false, error: 'Submission not found' });
    }

    // 2. Verify Hackathon exists and user is assigned as Judge
    const hackathon = await Hackathon.findById(submission.hackathon);
    if (!hackathon.judges.includes(req.user.id) && req.user.role !== 'Admin') {
      return res.status(403).json({ success: false, error: 'You are not assigned as a judge for this hackathon' });
    }

    // 3. Upsert review
    let review = await Review.findOne({ submission: submissionId, judge: req.user.id });

    if (review) {
      review.scores = scores;
      review.feedback = feedback;
    } else {
      review = new Review({
        judge: req.user.id,
        submission: submissionId,
        hackathon: submission.hackathon,
        scores,
        feedback
      });
    }

    await review.save();

    // Set submission status to Under Review
    if (submission.status === 'Pending') {
      submission.status = 'Under Review';
      await submission.save();
    }

    return res.status(200).json({
      success: true,
      data: review
    });
  } catch (error) {
    console.error('Submit Evaluation Error:', error);
    return res.status(500).json({ success: false, error: 'Server error processing evaluation review' });
  }
};

// @desc    Get reviews for a submission
// @route   GET /api/reviews/submission/:submissionId
// @access  Private (Organizer, Judge, Admin)
exports.getSubmissionReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ submission: req.params.submissionId })
      .populate('judge', 'name email');

    return res.status(200).json({ success: true, data: reviews });
  } catch (error) {
    console.error('Get Submission Reviews Error:', error);
    return res.status(500).json({ success: false, error: 'Server error fetching evaluation details' });
  }
};

// @desc    Get leaderboard rankings for a specific hackathon
// @route   GET /api/reviews/leaderboard/:hackathonId
// @access  Public
exports.getLeaderboard = async (req, res) => {
  try {
    const { hackathonId } = req.params;

    // 1. Fetch all reviews for this hackathon
    const reviews = await Review.find({ hackathon: hackathonId })
      .populate({
        path: 'submission',
        populate: { path: 'team', select: 'name' }
      });

    // 2. Aggregate scores per submission (in case multiple judges evaluated)
    // Group by submission to compute average score
    const submissionScores = {};

    reviews.forEach((rev) => {
      const subId = rev.submission?._id?.toString();
      if (!subId) return;

      if (!submissionScores[subId]) {
        submissionScores[subId] = {
          submissionId: subId,
          projectName: rev.submission.projectName,
          teamName: rev.submission.team?.name || 'Unknown Squad',
          totalReviews: 0,
          cumulativeScore: 0
        };
      }

      submissionScores[subId].cumulativeScore += rev.totalScore;
      submissionScores[subId].totalReviews += 1;
    });

    // Compute averages and convert to list
    const rankingList = Object.values(submissionScores).map((item) => ({
      submissionId: item.submissionId,
      projectName: item.projectName,
      teamName: item.teamName,
      totalScore: Number((item.cumulativeScore / item.totalReviews).toFixed(2))
    }));

    // Sort descending by score
    rankingList.sort((a, b) => b.totalScore - a.aScore); // Wait, b.totalScore - a.totalScore!
    // Correct sorting:
    rankingList.sort((a, b) => b.totalScore - a.totalScore);

    // Add rank positions
    const rankedList = rankingList.map((item, index) => ({
      rank: index + 1,
      ...item
    }));

    return res.status(200).json({
      success: true,
      data: rankedList
    });
  } catch (error) {
    console.error('Get Leaderboard Error:', error);
    return res.status(500).json({ success: false, error: 'Server error compiling leaderboard rankings' });
  }
};
