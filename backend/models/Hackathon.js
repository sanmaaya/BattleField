const mongoose = require('mongoose');

const hackathonSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please provide a hackathon title'],
      trim: true,
      maxlength: [100, 'Title cannot be more than 100 characters']
    },
    description: {
      type: String,
      required: [true, 'Please provide a hackathon description']
    },
    theme: {
      type: String,
      required: [true, 'Please provide a hackathon theme (e.g., AI, Web3, FinTech)'],
      trim: true
    },
    startDate: {
      type: Date,
      required: [true, 'Please provide a start date']
    },
    endDate: {
      type: Date,
      required: [true, 'Please provide an end date']
    },
    registrationDeadline: {
      type: Date,
      required: [true, 'Please provide a registration deadline']
    },
    mode: {
      type: String,
      enum: ['Online', 'Offline'],
      default: 'Online'
    },
    location: {
      type: String,
      required: [
        function () {
          return this.mode === 'Offline';
        },
        'Location is required for offline hackathons'
      ],
      default: ''
    },
    organizer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    isRegistrationOpen: {
      type: Boolean,
      default: true
    },
    isDraft: {
      type: Boolean,
      default: true // Created as draft initially
    },
    publishingFeePaid: {
      type: Boolean,
      default: false // Set to true after platform fee payment
    },
    entryFee: {
      type: Number,
      default: 0 // Free by default, otherwise specified
    },
    grandPrize: {
      type: String,
      default: ''
    },
    banner: {
      type: String,
      default: ''
    },
    sponsors: {
      type: [String],
      default: []
    },
    eligibility: {
      maxGradYear: { type: Number },
      minCgpa: { type: Number },
      requiredSkills: { type: [String], default: [] },
      collegeOnly: { type: Boolean, default: false },
      country: { type: String, default: '' },
      minAge: { type: Number }
    },
    rules: {
      type: String,
      default: ''
    },
    resources: {
      type: String,
      default: ''
    },
    timeline: {
      type: String,
      default: ''
    },
    problemStatements: [
      {
        title: { type: String, required: true },
        description: { type: String, required: true }
      }
    ],
    problemAssignmentMode: {
      type: String,
      enum: ['Manual', 'Random'],
      default: 'Manual'
    },
    minTeamSize: {
      type: Number,
      default: 1,
      min: [1, 'Minimum team size must be at least 1']
    },
    maxTeamSize: {
      type: Number,
      default: 4,
      min: [1, 'Maximum team size must be at least 1']
    },
    judgingCriteria: {
      type: [String],
      default: [
        'Innovation',
        'Technical Complexity',
        'UI/UX',
        'Functionality',
        'Scalability',
        'Documentation',
        'Presentation'
      ]
    },
    judges: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
      }
    ],
    winners: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Team' // Will connect to Team schema in later phases
      }
    ],
    status: {
      type: String,
      enum: ['Upcoming', 'Ongoing', 'Completed'],
      default: 'Upcoming'
    }

  },
  {
    timestamps: true
  }
);

// Pre-save hook to dynamically compute the Hackathon status based on current dates
hackathonSchema.pre('save', function (next) {
  const now = new Date();
  
  if (now < this.startDate) {
    this.status = 'Upcoming';
  } else if (now >= this.startDate && now <= this.endDate) {
    this.status = 'Ongoing';
  } else {
    this.status = 'Completed';
  }

  next();
});

module.exports = mongoose.model('Hackathon', hackathonSchema);
