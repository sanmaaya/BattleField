const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide a name'],
      trim: true,
      maxlength: [50, 'Name cannot be more than 50 characters']
    },
    email: {
      type: String,
      required: [true, 'Please provide an email'],
      unique: true,
      trim: true,
      lowercase: true,
      match: [
        /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
        'Please provide a valid email address'
      ]
    },
    password: {
      type: String,
      required: [true, 'Please provide a password'],
      minlength: [6, 'Password must be at least 6 characters'],
      select: false // Exclude from query results by default for security
    },
    role: {
      type: String,
      enum: ['Admin', 'Organizer', 'Participant', 'Judge'],
      default: 'Participant'
    },
    isApproved: {
      type: Boolean,
      default: false // Admin approval required for Organizers
    },
    isBlocked: {
      type: Boolean,
      default: false
    },
    organization: {
      name: { type: String, default: '' },
      logo: { type: String, default: '' },
      website: { type: String, default: '' },
      linkedin: { type: String, default: '' },
      description: { type: String, default: '' },
      phone: { type: String, default: '' },
      contactEmail: { type: String, default: '' },
      gst: { type: String, default: '' }
    },
    profile: {
      bio: { type: String, default: '' },
      skills: [{ type: String }],
      github: { type: String, default: '' },
      phoneNumber: { type: String, default: '' },
      linkedin: { type: String, default: '' },
      college: { type: String, default: '' },
      avatar: { type: String, default: '' },
      resumeUrl: { type: String, default: '' },
      portfolioUrl: { type: String, default: '' },
      degree: { type: String, default: '' },
      branch: { type: String, default: '' },
      graduationYear: { type: Number },
      cgpa: { type: Number },
      experience: { type: String, default: '' },
      certificates: [{
        title: { type: String, default: '' },
        issuer: { type: String, default: '' },
        issueDate: { type: String, default: '' }
      }],
      projects: [{
        title: { type: String, default: '' },
        description: { type: String, default: '' },
        githubUrl: { type: String, default: '' },
        demoUrl: { type: String, default: '' }
      }]
    }
  },
  {
    timestamps: true // Automatically creates createdAt and updatedAt
  }
);

// Hash the password before saving
userSchema.pre('save', async function (next) {
  // Only hash password if it was modified (or is new)
  if (!this.isModified('password')) {
    return next();
  }

  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (err) {
    next(err);
  }
});

// Instance method to compare password
userSchema.methods.comparePassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', userSchema);
