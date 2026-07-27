const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema(
  {
    judge: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    submission: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Submission',
      required: true
    },
    hackathon: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Hackathon',
      required: true
    },
    scores: {
      innovation: { type: Number, min: 0, max: 10, default: 0 },
      complexity: { type: Number, min: 0, max: 10, default: 0 },
      ui: { type: Number, min: 0, max: 10, default: 0 },
      functionality: { type: Number, min: 0, max: 10, default: 0 },
      scalability: { type: Number, min: 0, max: 10, default: 0 },
      presentation: { type: Number, min: 0, max: 10, default: 0 }
    },
    feedback: {
      type: String,
      required: [true, 'Please provide evaluation comments/feedback']
    },
    totalScore: {
      type: Number,
      default: 0
    }
  },
  {
    timestamps: true
  }
);

// Compound index: one review per judge per submission
reviewSchema.index({ submission: 1, judge: 1 }, { unique: true });

// Pre-save hook to automatically calculate totalScore
reviewSchema.pre('save', function (next) {
  const { innovation, complexity, ui, functionality, scalability, presentation } = this.scores;
  this.totalScore = innovation + complexity + ui + functionality + scalability + presentation;
  next();
});

module.exports = mongoose.model('Review', reviewSchema);
