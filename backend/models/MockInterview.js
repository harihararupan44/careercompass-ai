const mongoose = require('mongoose');

const mockQuestionItemSchema = new mongoose.Schema(
  {
    questionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'InterviewQuestion',
      required: false
    },
    question: {
      type: String,
      required: [true, 'Question text snapshot is required']
    },
    category: {
      type: String,
      default: 'Technical'
    },
    difficulty: {
      type: String,
      default: 'Beginner'
    },
    expectedTopics: {
      type: [String],
      default: []
    },
    hint: {
      type: String,
      default: ''
    },
    modelAnswer: {
      type: String,
      default: ''
    },
    answer: {
      type: String,
      default: ''
    },
    answeredAt: {
      type: Date,
      default: null
    },
    score: {
      type: Number,
      default: null
    },
    feedback: {
      type: mongoose.Schema.Types.Mixed,
      default: null
    },
    skipped: {
      type: Boolean,
      default: false
    }
  },
  { _id: true }
);

const mockInterviewSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User ID is required'],
      index: true
    },
    interview: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Interview',
      required: false,
      index: true
    },
    job: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Job',
      required: false,
      index: true
    },
    resume: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Resume',
      required: false,
      index: true
    },
    title: {
      type: String,
      required: [true, 'Mock interview title is required'],
      trim: true
    },
    interviewType: {
      type: String,
      default: 'Mixed'
    },
    difficulty: {
      type: String,
      enum: ['Beginner', 'Intermediate', 'Advanced', 'Adaptive'],
      default: 'Beginner',
      index: true
    },
    currentDifficulty: {
      type: String,
      enum: ['Beginner', 'Intermediate', 'Advanced'],
      default: 'Beginner'
    },
    questionCount: {
      type: Number,
      default: 5
    },
    currentQuestionIndex: {
      type: Number,
      default: 0
    },
    timerSeconds: {
      type: Number,
      default: 0
    },
    questions: {
      type: [mockQuestionItemSchema],
      default: []
    },
    status: {
      type: String,
      enum: ['Not Started', 'In Progress', 'Completed'],
      default: 'Not Started',
      index: true
    },
    startedAt: {
      type: Date,
      default: null
    },
    completedAt: {
      type: Date,
      default: null
    },
    overallNotes: {
      type: String,
      default: '',
      trim: true
    },
    company: {
      type: String,
      default: '',
      trim: true
    },
    role: {
      type: String,
      default: '',
      trim: true
    },
    targetRole: {
      type: String,
      default: '',
      trim: true
    },
    experienceLevel: {
      type: String,
      default: 'Entry / Fresher-Friendly'
    },
    score: {
      type: Number,
      default: null,
      min: 0,
      max: 100
    },
    skillBreakdown: {
      type: Map,
      of: Number,
      default: {}
    },
    weaknesses: {
      type: [String],
      default: []
    },
    resolvedWeaknesses: {
      type: [String],
      default: []
    },
    actionPlan: {
      studyRecommendations: { type: [String], default: [] },
      practiceChallenge: { type: String, default: '' },
      suggestedQuestions: { type: [String], default: [] },
      nextFocus: { type: String, default: '' }
    }
  },
  {
    timestamps: true
  }
);

// Compound indexes
mockInterviewSchema.index({ user: 1, status: 1 });
mockInterviewSchema.index({ user: 1, createdAt: -1 });

// Ensure virtual id is serialized
mockInterviewSchema.set('toJSON', {
  virtuals: true,
  transform: (doc, ret) => {
    ret.id = ret._id.toString();
    return ret;
  }
});

const MockInterview = mongoose.model('MockInterview', mockInterviewSchema);

module.exports = MockInterview;
