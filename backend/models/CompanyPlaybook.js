const mongoose = require('mongoose');

const interviewRoundSchema = new mongoose.Schema(
  {
    roundNumber: { type: Number, required: true },
    roundName: { type: String, required: true },
    roundType: { type: String, default: 'Technical' }, // OA, Technical, System Design, Case Study, Behavioral/HR
    description: { type: String, default: '' },
    duration: { type: String, default: '45-60 mins' },
    commonTopics: { type: [String], default: [] },
    frequentQuestions: { type: [String], default: [] },
    requiredSkills: { type: [String], default: [] },
    preparationTips: { type: [String], default: [] }
  },
  { _id: true }
);

const companyPlaybookSchema = new mongoose.Schema(
  {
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
    difficulty: {
      type: String,
      enum: ['Easy', 'Medium', 'Medium-Hard', 'Hard'],
      default: 'Hard'
    },
    experienceLevel: {
      type: String,
      default: '0-3 YOE'
    },
    overview: {
      type: String,
      default: ''
    },
    techStack: {
      type: [String],
      default: []
    },
    hiringProcess: {
      type: [interviewRoundSchema],
      default: []
    },
    commonTopics: {
      type: [String],
      default: []
    },
    questionPatterns: {
      type: [String],
      default: []
    },
    requiredSkills: {
      type: [String],
      default: []
    },
    preparationRecommendations: {
      type: [String],
      default: []
    },
    recommendedResources: {
      type: [
        {
          title: String,
          url: String,
          type: { type: String } // Book, Article, Practice Repo, Video
        }
      ],
      default: []
    },
    evaluationCriteria: {
      type: [String],
      default: ['Problem Solving', 'Data Structures', 'Code Cleanliness', 'Communication', 'System Architecture']
    },
    averageCompensation: {
      type: String,
      default: '₹18 LPA - ₹36 LPA'
    }
  },
  {
    timestamps: true
  }
);

companyPlaybookSchema.index({ company: 1, role: 1 });

companyPlaybookSchema.set('toJSON', {
  virtuals: true,
  transform: (doc, ret) => {
    ret.id = ret._id ? ret._id.toString() : undefined;
    delete ret._id;
    delete ret.__v;
    return ret;
  }
});

module.exports = mongoose.model('CompanyPlaybook', companyPlaybookSchema);
