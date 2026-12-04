const mongoose = require('mongoose');

const prepProgressSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User ID is required'],
      index: true
    },
    company: {
      type: String,
      required: [true, 'Company name is required'],
      trim: true,
      index: true
    },
    role: {
      type: String,
      required: [true, 'Role title is required'],
      trim: true,
      index: true
    },
    checkedSkills: {
      type: [String],
      default: []
    },
    completedTopics: {
      type: [String],
      default: []
    },
    completedQuestions: {
      type: [String],
      default: []
    },
    readinessScore: {
      type: Number,
      default: 0,
      min: 0,
      max: 100
    },
    personalNotes: {
      type: String,
      default: ''
    },
    targetDate: {
      type: Date,
      default: null
    },
    lastAccessedAt: {
      type: Date,
      default: Date.now
    }
  },
  {
    timestamps: true
  }
);

// Unique progress per user per company + role
prepProgressSchema.index({ user: 1, company: 1, role: 1 }, { unique: true });

prepProgressSchema.set('toJSON', {
  virtuals: true,
  transform: (doc, ret) => {
    ret.id = ret._id ? ret._id.toString() : undefined;
    delete ret._id;
    delete ret.__v;
    return ret;
  }
});

module.exports = mongoose.model('PrepProgress', prepProgressSchema);
