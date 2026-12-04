const mongoose = require('mongoose');

const jdAnalysisSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true
    },
    jobTitle: {
      type: String,
      default: 'Software Engineer',
      trim: true
    },
    targetRole: {
      type: String,
      default: 'Software Engineer',
      trim: true
    },
    company: {
      type: String,
      default: 'Target Company',
      trim: true
    },
    jobDescription: {
      type: String,
      required: true
    },
    resumeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Resume',
      default: null
    },
    resumeTitle: {
      type: String,
      default: 'Active Profile'
    },
    dataSource: {
      type: String,
      default: 'profile'
    },
    matchScore: {
      type: Number,
      required: true,
      min: 0,
      max: 100
    },
    confidence: {
      type: String,
      enum: ['high', 'medium', 'low'],
      default: 'high'
    },
    roleDifficulty: {
      type: String,
      default: 'Moderate'
    },
    matchedSkills: {
      type: [String],
      default: []
    },
    directMatches: {
      type: [mongoose.Schema.Types.Mixed],
      default: []
    },
    partialMatches: {
      type: [mongoose.Schema.Types.Mixed],
      default: []
    },
    categoryBreakdown: {
      type: mongoose.Schema.Types.Mixed,
      default: {}
    },
    missingRequiredSkills: {
      type: [String],
      default: []
    },
    missingPreferredSkills: {
      type: [String],
      default: []
    },
    softSkillsMatched: {
      type: [String],
      default: []
    },
    softSkillsMissing: {
      type: [String],
      default: []
    },
    scoreBreakdown: {
      technicalSkillCoverage: { type: Number, default: 0 },
      preferredCoverage: { type: Number, default: 0 },
      experienceAlignment: { type: Number, default: 0 },
      educationAlignment: { type: Number, default: 0 },
      softSkillCoverage: { type: Number, default: 0 },
      keywordMatchRatio: { type: Number, default: 0 },
      requiredSkillsScore: { type: Number, default: 0 },
      preferredSkillsScore: { type: Number, default: 0 },
      experienceAlignmentScore: { type: Number, default: 0 },
      projectImplementationScore: { type: Number, default: 0 },
      educationCertificationScore: { type: Number, default: 0 },
      softSkillScore: { type: Number, default: 0 },
      csFoundationsScore: { type: Number, default: 0 },
      projectEvidenceScore: { type: Number, default: 0 }
    },
    recommendations: {
      type: [String],
      default: []
    },
    learningRoadmap: {
      type: [mongoose.Schema.Types.Mixed],
      default: []
    },
    summary: {
      type: String,
      default: ''
    },
    analysisId: {
      type: String,
      required: true,
      index: true
    }
  },
  {
    timestamps: true
  }
);

jdAnalysisSchema.index({ user: 1, createdAt: -1 });

module.exports = mongoose.model('JdAnalysis', jdAnalysisSchema);
