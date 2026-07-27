const mongoose = require('mongoose');
const crypto = require('crypto');

const teamSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide a team name'],
      trim: true,
      maxlength: [50, 'Team name cannot exceed 50 characters']
    },
    hackathon: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Hackathon',
      required: true
    },
    leader: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    members: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
      }
    ],
    inviteCode: {
      type: String,
      unique: true
    },
    status: {
      type: String,
      enum: ['Pending', 'Approved', 'Rejected'],
      default: 'Pending'
    },
    problemStatement: {
      type: String,
      default: ''
    },
    entryFeePaid: {
      type: Boolean,
      default: false
    }
  },
  {
    timestamps: true
  }
);

// Compound index to guarantee team name uniqueness within a single hackathon
teamSchema.index({ hackathon: 1, name: 1 }, { unique: true });

// Pre-save hook to generate a secure random 6-character alphanumeric invite code on create
teamSchema.pre('save', function (next) {
  if (!this.inviteCode) {
    this.inviteCode = crypto.randomBytes(3).toString('hex').toUpperCase(); // 6 chars (e.g. A1B2C3)
  }
  next();
});

module.exports = mongoose.model('Team', teamSchema);
