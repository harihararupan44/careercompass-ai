const mongoose = require('mongoose');

const competencyLevelSchema = new mongoose.Schema(
  {
    description: { type: String, default: '' },
    expectations: { type: [String], default: [] },
    targetYOE: { type: String, default: '0-2 YOE' }
  },
  { _id: false }
);

const practicalProjectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, default: '' },
    suggestedTech: { type: [String], default: [] },
    keyFeatures: { type: [String], default: [] }
  },
  { _id: false }
);

const sampleQuestionSchema = new mongoose.Schema(
  {
    question: { type: String, required: true },
    difficulty: { type: String, enum: ['Beginner', 'Beginner / Fresher', 'Easy', 'Intermediate', 'Advanced'], default: 'Beginner / Fresher' },
    topic: { type: String, default: 'Core Fundamentals' },
    expectedPoints: { type: [String], default: [] },
    explanation: { type: String, default: '' },
    followUp: { type: String, default: '' }
  },
  { _id: false }
);

const roadmapPhaseSchema = new mongoose.Schema(
  {
    phase: { type: String, required: true },
    duration: { type: String, default: 'Weeks 1-2' },
    topics: { type: [String], default: [] },
    milestones: { type: [String], default: [] }
  },
  { _id: false }
);

const jobRoleSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Role title is required'],
      unique: true,
      trim: true,
      index: true
    },
    slug: {
      type: String,
      unique: true,
      lowercase: true,
      trim: true,
      index: true
    },
    jobFamily: {
      type: String,
      required: [true, 'Job family is required'],
      enum: [
        'Software Development',
        'Computer Science and Data',
        'Cloud and Infrastructure',
        'Testing and Specialized Engineering',
        'Business and Product'
      ],
      index: true
    },
    overview: {
      type: String,
      default: ''
    },
    responsibilities: {
      type: [String],
      default: []
    },
    requiredSkills: {
      type: [String],
      default: [],
      index: true
    },
    preferredSkills: {
      type: [String],
      default: []
    },
    coreFundamentals: {
      type: [String],
      default: []
    },
    toolsAndTechnologies: {
      type: [String],
      default: []
    },
    competencyLevels: {
      beginner: { type: competencyLevelSchema, default: () => ({}) },
      intermediate: { type: competencyLevelSchema, default: () => ({}) },
      advanced: { type: competencyLevelSchema, default: () => ({}) }
    },
    commonInterviewTopics: {
      type: [String],
      default: []
    },
    sampleQuestions: {
      type: [sampleQuestionSchema],
      default: []
    },
    codingPracticeAreas: {
      type: [String],
      default: []
    },
    practicalProjects: {
      type: [practicalProjectSchema],
      default: []
    },
    scenarioQuestions: {
      type: [String],
      default: []
    },
    behavioralQuestions: {
      type: [String],
      default: []
    },
    preparationRoadmap: {
      type: [roadmapPhaseSchema],
      default: []
    },
    relatedRoles: {
      type: [String],
      default: []
    },
    transferableSkills: {
      type: [String],
      default: []
    },
    assessmentCategories: {
      type: [String],
      default: ['Technical', 'Problem Solving', 'System Design', 'Behavioral']
    },
    isActive: {
      type: Boolean,
      default: true,
      index: true
    }
  },
  {
    timestamps: true
  }
);

// Auto-generate slug
jobRoleSchema.pre('validate', function () {
  if (this.title && !this.slug) {
    this.slug = this.title
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }
});

jobRoleSchema.index({ jobFamily: 1, title: 1 });
jobRoleSchema.index({ title: 'text', overview: 'text', requiredSkills: 'text' });

jobRoleSchema.set('toJSON', {
  virtuals: true,
  transform: (doc, ret) => {
    ret.id = ret._id ? ret._id.toString() : undefined;
    delete ret._id;
    delete ret.__v;
    return ret;
  }
});

module.exports = mongoose.model('JobRole', jobRoleSchema);
