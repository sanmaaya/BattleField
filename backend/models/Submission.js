const mongoose = require('mongoose');

const submissionSchema = new mongoose.Schema(
  {
    projectName: {
      type: String,
      required: [true, 'Please provide a project name'],
      trim: true
    },
    problemStatement: {
      type: String,
      required: [true, 'Please provide a problem statement']
    },
    solution: {
      type: String,
      required: [true, 'Please provide a solution description']
    },
    description: {
      type: String,
      required: [true, 'Please provide a description']
    },
    githubUrl: {
      type: String,
      required: [true, 'Please provide a GitHub repository URL'],
      trim: true
    },
    liveDemoUrl: {
      type: String,
      trim: true
    },
    techStack: {
      type: [String],
      required: [true, 'Please select the tech stack used']
    },
    team: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Team',
      required: true
    },
    hackathon: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Hackathon',
      required: true
    },
    submittedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    status: {
      type: String,
      enum: ['Pending', 'Under Review', 'Approved', 'Rejected'],
      default: 'Pending'
    }
  },
  {
    timestamps: true
  }
);

// Guarantee one submission per team inside a specific hackathon
submissionSchema.index({ hackathon: 1, team: 1 }, { unique: true });

module.exports = mongoose.model('Submission', submissionSchema);
