const mongoose = require('mongoose');

const hiredJourneySchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: false,
      index: true
    },
    candidateName: {
      type: String,
      required: [true, 'Candidate name is required'],
      trim: true
    },
    avatar: {
      type: String,
      default: ''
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
    offerDate: {
      type: String,
      default: 'Recent'
    },
    packageOffered: {
      type: String,
      default: ''
    },
    experienceLevel: {
      type: String,
      default: 'Fresher / 1-2 YOE'
    },
    startingBackground: {
      type: String,
      default: ''
    },
    skillsAtStart: {
      type: [String],
      default: []
    },
    skillsLearned: {
      type: [String],
      default: []
    },
    projectsBuilt: {
      type: [
        {
          name: String,
          description: String,
          tech: [String],
          impact: String
        }
      ],
      default: []
    },
    interviewTimeline: {
      type: String,
      default: '3 Weeks (4 Rounds)'
    },
    interviewRoundsBreakdown: {
      type: [
        {
          roundName: String,
          focus: String,
          keyQuestions: [String],
          difficulty: String
        }
      ],
      default: []
    },
    criticalSuccessFactors: {
      type: [String],
      default: []
    },
    preparationResources: {
      type: [String],
      default: []
    },
    adviceForCandidates: {
      type: String,
      default: ''
    },
    likesCount: {
      type: Number,
      default: 0
    },
    isVerified: {
      type: Boolean,
      default: true
    }
  },
  {
    timestamps: true
  }
);

hiredJourneySchema.index({ company: 1, role: 1 });
hiredJourneySchema.index({ createdAt: -1 });

hiredJourneySchema.set('toJSON', {
  virtuals: true,
  transform: (doc, ret) => {
    ret.id = ret._id ? ret._id.toString() : undefined;
    delete ret._id;
    delete ret.__v;
    return ret;
  }
});

module.exports = mongoose.model('HiredJourney', hiredJourneySchema);
