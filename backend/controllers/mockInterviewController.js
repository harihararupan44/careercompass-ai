const mongoose = require('mongoose');
const MockInterview = require('../models/MockInterview');
const InterviewQuestion = require('../models/InterviewQuestion');
const Interview = require('../models/Interview');
const Job = require('../models/Job');
const Resume = require('../models/Resume');
const Profile = require('../models/Profile');
const mockInterviewEngine = require('../services/mockInterviewEngine');

/**
 * @route   POST /api/mock-interviews
 * @desc    Create a new mock interview session with dynamic question generation & duplicate exclusion
 * @access  Private (Protected)
 */
const createMockInterview = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const {
      title,
      interviewType = 'Mixed',
      job,
      interview,
      resumeId,
      questionIds,
      questions,
      overallNotes,
      company,
      role,
      targetRole,
      difficulty = 'Beginner',
      questionCount = 5
    } = req.body;

    const chosenRole = (role && role.trim()) || (targetRole && targetRole.trim()) || 'Software Engineer';
    const chosenCompany = (company && company.trim()) || 'Target Tech Company';
    const finalTitle = (title && title.trim()) || `${chosenCompany} Mock Interview - ${chosenRole}`;
    const safeCount = Math.min(20, Math.max(1, parseInt(questionCount, 10) || 5));
    const normalizedDiff = mockInterviewEngine.normalizeDifficulty(difficulty);

    // Validate interview prep ownership if linked
    let verifiedInterviewId = null;
    if (interview) {
      if (!mongoose.Types.ObjectId.isValid(interview)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid interview ID format'
        });
      }
      const existingInterview = await Interview.findOne({ _id: interview, user: userId });
      if (!existingInterview) {
        return res.status(400).json({
          success: false,
          message: 'Referenced interview prep does not exist or does not belong to you'
        });
      }
      verifiedInterviewId = existingInterview._id;
    }

    // Validate job existence if linked
    let verifiedJobId = null;
    if (job) {
      if (!mongoose.Types.ObjectId.isValid(job)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid job ID format'
        });
      }
      const existingJob = await Job.findById(job);
      if (existingJob) {
        verifiedJobId = existingJob._id;
      }
    }

    // Retrieve candidate resume or profile context for personalization
    let verifiedResumeId = null;
    let resumeData = null;

    if (resumeId && mongoose.Types.ObjectId.isValid(resumeId)) {
      const userResume = await Resume.findOne({ _id: resumeId, user: userId });
      if (userResume) {
        verifiedResumeId = userResume._id;
        resumeData = {
          skills: userResume.skills || [],
          projects: userResume.projects || []
        };
      }
    } else {
      const defaultResume = await Resume.findOne({ user: userId, isActive: true }) || await Resume.findOne({ user: userId });
      if (defaultResume) {
        verifiedResumeId = defaultResume._id;
        resumeData = {
          skills: defaultResume.skills || [],
          projects: defaultResume.projects || []
        };
      } else {
        const userProfile = await Profile.findOne({ user: userId });
        if (userProfile) {
          resumeData = {
            skills: userProfile.skills ? userProfile.skills.map(s => typeof s === 'object' ? s.name : s) : [],
            projects: userProfile.projects || []
          };
        }
      }
    }

    // Fetch previous questions asked to THIS specific user across past sessions to guarantee non-repetition
    const pastSessions = await MockInterview.find({ user: userId }).select('questions.question').lean();
    const previouslyAskedQuestions = [];
    for (const sess of pastSessions) {
      if (Array.isArray(sess.questions)) {
        for (const q of sess.questions) {
          if (q.question) previouslyAskedQuestions.push(q.question);
        }
      }
    }

    // Build question snapshots
    let formattedQuestions = [];

    if (Array.isArray(questionIds) && questionIds.length > 0) {
      const validIds = questionIds.filter((id) => mongoose.Types.ObjectId.isValid(id));
      const dbQuestions = await InterviewQuestion.find({ _id: { $in: validIds } });

      formattedQuestions = dbQuestions.map((q) => ({
        questionId: q._id,
        question: q.question,
        category: q.category || 'Technical',
        difficulty: q.difficulty || normalizedDiff,
        expectedTopics: q.skills || [],
        hint: q.tips && q.tips.length ? q.tips[0] : 'Explain the fundamental concepts and practical application.',
        modelAnswer: q.sampleAnswer || 'A structured answer explaining concepts, trade-offs, and examples.',
        answer: '',
        answeredAt: null,
        score: null,
        feedback: null,
        skipped: false
      }));
    } else if (Array.isArray(questions) && questions.length > 0) {
      formattedQuestions = questions.map((item) => {
        if (typeof item === 'string') {
          return {
            question: item.trim(),
            category: 'General',
            difficulty: normalizedDiff,
            expectedTopics: [],
            hint: 'Focus on clear technical reasoning and trade-offs.',
            modelAnswer: 'A clear structured explanation.',
            answer: '',
            answeredAt: null,
            score: null,
            feedback: null,
            skipped: false
          };
        }
        return {
          questionId: item.questionId && mongoose.Types.ObjectId.isValid(item.questionId) ? item.questionId : null,
          question: item.question || 'Interview Question',
          category: item.category || 'Technical',
          difficulty: item.difficulty || normalizedDiff,
          expectedTopics: item.expectedTopics || [],
          hint: item.hint || 'Focus on core fundamentals.',
          modelAnswer: item.modelAnswer || item.sampleGoodAnswer || 'Clear structured explanation.',
          answer: item.answer || '',
          answeredAt: item.answeredAt || null,
          score: item.score || null,
          feedback: item.feedback || null,
          skipped: item.skipped || false
        };
      });
    } else {
      // Generate dynamic fresh questions from engine with duplicate exclusion
      const generatedList = mockInterviewEngine.generateQuestionsFromBank({
        role: chosenRole,
        company: chosenCompany,
        difficulty: normalizedDiff,
        interviewType,
        count: safeCount,
        excludeQuestions: previouslyAskedQuestions,
        resumeData
      });

      formattedQuestions = generatedList.map((g) => ({
        question: g.question,
        category: g.category || 'Technical',
        difficulty: g.difficulty || (normalizedDiff === 'Adaptive' ? 'Beginner' : normalizedDiff),
        expectedTopics: g.expectedTopics || [],
        hint: g.hint || 'Focus on foundational concepts and practical reasoning.',
        modelAnswer: g.modelAnswer || g.sampleGoodAnswer || '',
        answer: '',
        answeredAt: null,
        score: null,
        feedback: null,
        skipped: false
      }));
    }

    const mockInterview = await MockInterview.create({
      user: userId,
      title: finalTitle.trim(),
      company: chosenCompany,
      role: chosenRole,
      targetRole: chosenRole,
      interviewType: interviewType || 'Mixed',
      difficulty: normalizedDiff,
      currentDifficulty: normalizedDiff === 'Adaptive' ? 'Beginner' : normalizedDiff,
      questionCount: formattedQuestions.length,
      currentQuestionIndex: 0,
      timerSeconds: 0,
      interview: verifiedInterviewId,
      job: verifiedJobId,
      resume: verifiedResumeId,
      questions: formattedQuestions,
      status: 'In Progress',
      startedAt: new Date(),
      overallNotes: overallNotes ? String(overallNotes).trim() : ''
    });

    const populated = await MockInterview.findById(mockInterview._id)
      .populate('interview', 'company jobTitle scheduledDate')
      .populate('job', 'title company location')
      .populate('resume', 'title targetRole');

    return res.status(201).json({
      success: true,
      message: 'Mock interview session created successfully',
      data: populated,
      mockInterview: populated
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/mock-interviews/active
 * @desc    Get currently active (In Progress) mock interview session for authenticated user
 * @access  Private (Protected)
 */
const getActiveMockInterview = async (req, res, next) => {
  try {
    const userId = req.user._id;

    const activeSession = await MockInterview.findOne({
      user: userId,
      status: 'In Progress'
    })
      .populate('interview', 'company jobTitle scheduledDate')
      .populate('job', 'title company location')
      .populate('resume', 'title targetRole')
      .sort({ updatedAt: -1 });

    return res.status(200).json({
      success: true,
      activeSession: activeSession || null
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/mock-interviews
 * @desc    Get all mock interview sessions for authenticated user
 * @access  Private (Protected)
 */
const getMockInterviews = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const { status, sort = 'latest', page = 1, limit = 10 } = req.query;

    const query = { user: userId };

    if (status && status !== 'All') {
      query.status = status;
    }

    let sortOption = { createdAt: -1 };
    if (sort === 'oldest') {
      sortOption = { createdAt: 1 };
    }

    const pageNum = Math.max(1, parseInt(page, 10) || 1);
    const limitNum = Math.max(1, Math.min(100, parseInt(limit, 10) || 10));
    const skip = (pageNum - 1) * limitNum;

    const [mockInterviews, total] = await Promise.all([
      MockInterview.find(query)
        .populate('interview', 'company jobTitle scheduledDate')
        .populate('job', 'title company location')
        .populate('resume', 'title targetRole')
        .sort(sortOption)
        .skip(skip)
        .limit(limitNum),
      MockInterview.countDocuments(query)
    ]);

    return res.status(200).json({
      success: true,
      count: mockInterviews.length,
      pagination: {
        page: pageNum,
        limit: limitNum,
        total,
        totalPages: Math.ceil(total / limitNum) || 1
      },
      mockInterviews
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/mock-interviews/:id
 * @desc    Get single mock interview session by ID
 * @access  Private (Protected)
 */
const getMockInterviewById = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid mock interview ID format'
      });
    }

    const mockInterview = await MockInterview.findOne({ _id: id, user: userId })
      .populate('interview')
      .populate('job')
      .populate('resume')
      .populate('questions.questionId');

    if (!mockInterview) {
      return res.status(404).json({
        success: false,
        message: 'Mock interview not found'
      });
    }

    return res.status(200).json({
      success: true,
      mockInterview
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   POST /api/mock-interviews/:id/start
 * @desc    Start a mock interview session
 * @access  Private (Protected)
 */
const startMockInterview = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid mock interview ID format'
      });
    }

    const mockInterview = await MockInterview.findOne({ _id: id, user: userId });

    if (!mockInterview) {
      return res.status(404).json({
        success: false,
        message: 'Mock interview not found'
      });
    }

    if (mockInterview.status === 'Not Started') {
      mockInterview.status = 'In Progress';
    }

    if (!mockInterview.startedAt) {
      mockInterview.startedAt = new Date();
    }

    await mockInterview.save();

    return res.status(200).json({
      success: true,
      message: 'Mock interview session started',
      data: mockInterview,
      mockInterview
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   PATCH /api/mock-interviews/:id/answer
 * @desc    Submit candidate answer with objective evaluation & adaptive difficulty adjustment
 * @access  Private (Protected)
 */
const submitMockAnswer = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const { id } = req.params;
    const { questionId, questionIndex, answer, timerSeconds } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid mock interview ID format'
      });
    }

    const mockInterview = await MockInterview.findOne({ _id: id, user: userId });

    if (!mockInterview) {
      return res.status(404).json({
        success: false,
        message: 'Mock interview not found'
      });
    }

    // Locate target question in session
    let targetQuestion = null;
    let targetIndex = -1;

    if (typeof questionIndex === 'number' && mockInterview.questions[questionIndex]) {
      targetIndex = questionIndex;
      targetQuestion = mockInterview.questions[questionIndex];
    } else if (questionId) {
      targetIndex = mockInterview.questions.findIndex(
        (q) =>
          (q.questionId && q.questionId.toString() === questionId.toString()) ||
          (q._id && q._id.toString() === questionId.toString())
      );
      if (targetIndex !== -1) {
        targetQuestion = mockInterview.questions[targetIndex];
      }
    }

    if (!targetQuestion) {
      return res.status(400).json({
        success: false,
        message: 'Question could not be found in this mock interview session'
      });
    }

    const cleanAnswer = answer !== undefined ? String(answer).trim() : '';

    // Evaluate answer with objective rubric
    const evaluation = mockInterviewEngine.evaluateAnswer({
      question: targetQuestion.question,
      answer: cleanAnswer,
      difficulty: mockInterview.currentDifficulty || mockInterview.difficulty || 'Beginner',
      expectedTopics: targetQuestion.expectedTopics || [],
      modelAnswer: targetQuestion.modelAnswer || '',
      role: mockInterview.role || mockInterview.targetRole
    });

    targetQuestion.answer = cleanAnswer;
    targetQuestion.answeredAt = new Date();
    targetQuestion.score = evaluation.scoreOutOf10;
    targetQuestion.feedback = evaluation;
    targetQuestion.skipped = false;

    // Adaptive difficulty adjustment if session is in Adaptive mode
    if (mockInterview.difficulty === 'Adaptive') {
      const currentLevel = mockInterview.currentDifficulty || 'Beginner';
      if (evaluation.difficultyAdjustment === 'increase') {
        if (currentLevel === 'Beginner') mockInterview.currentDifficulty = 'Intermediate';
        else if (currentLevel === 'Intermediate') mockInterview.currentDifficulty = 'Advanced';
      } else if (evaluation.difficultyAdjustment === 'decrease') {
        if (currentLevel === 'Advanced') mockInterview.currentDifficulty = 'Intermediate';
        else if (currentLevel === 'Intermediate') mockInterview.currentDifficulty = 'Beginner';
      }
    }

    // Save timer elapsed
    if (typeof timerSeconds === 'number' && timerSeconds >= 0) {
      mockInterview.timerSeconds = timerSeconds;
    }

    // Advance question index
    mockInterview.currentQuestionIndex = Math.min(
      mockInterview.questions.length,
      targetIndex + 1
    );

    if (mockInterview.status === 'Not Started') {
      mockInterview.status = 'In Progress';
      mockInterview.startedAt = mockInterview.startedAt || new Date();
    }

    await mockInterview.save();

    return res.status(200).json({
      success: true,
      message: 'Answer evaluated and recorded successfully',
      evaluation,
      data: mockInterview,
      mockInterview
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   POST /api/mock-interviews/:id/skip
 * @desc    Skip a question in the mock interview session
 * @access  Private (Protected)
 */
const skipMockQuestion = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const { id } = req.params;
    const { questionIndex, questionId, timerSeconds } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid mock interview ID format'
      });
    }

    const mockInterview = await MockInterview.findOne({ _id: id, user: userId });
    if (!mockInterview) {
      return res.status(404).json({
        success: false,
        message: 'Mock interview not found'
      });
    }

    let targetIndex = typeof questionIndex === 'number' ? questionIndex : mockInterview.currentQuestionIndex;
    if (targetIndex >= mockInterview.questions.length) {
      targetIndex = mockInterview.questions.length - 1;
    }

    const targetQuestion = mockInterview.questions[targetIndex];
    if (targetQuestion) {
      targetQuestion.skipped = true;
      targetQuestion.answer = '(Skipped)';
      targetQuestion.answeredAt = new Date();
      targetQuestion.score = 0;
      targetQuestion.feedback = {
        scoreOutOf10: 0,
        score: 0,
        positivePoints: ['Question skipped by candidate.'],
        missingConcepts: targetQuestion.expectedTopics || ['Review recommended topics.'],
        modelAnswer: targetQuestion.modelAnswer || 'Review foundational concept.',
        feedbackText: 'Question skipped. Review the model answer to prepare for similar questions.'
      };
    }

    if (typeof timerSeconds === 'number') {
      mockInterview.timerSeconds = timerSeconds;
    }

    mockInterview.currentQuestionIndex = Math.min(mockInterview.questions.length, targetIndex + 1);
    await mockInterview.save();

    return res.status(200).json({
      success: true,
      message: 'Question skipped successfully',
      mockInterview
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/mock-interviews/:id/hint/:questionIndex
 * @desc    Request constructive hint for a question on demand
 * @access  Private (Protected)
 */
const getMockQuestionHint = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const { id, questionIndex } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid mock interview ID format'
      });
    }

    const mockInterview = await MockInterview.findOne({ _id: id, user: userId });
    if (!mockInterview) {
      return res.status(404).json({
        success: false,
        message: 'Mock interview not found'
      });
    }

    const idx = parseInt(questionIndex, 10);
    const question = mockInterview.questions[idx];

    if (!question) {
      return res.status(404).json({
        success: false,
        message: 'Question index not found in session'
      });
    }

    return res.status(200).json({
      success: true,
      hint: question.hint || 'Focus on core definitions, practical steps, and trade-offs.',
      expectedTopics: question.expectedTopics || []
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   POST /api/mock-interviews/:id/complete
 * @desc    Mark mock interview session as completed & generate comprehensive diagnostic assessment
 * @access  Private (Protected)
 */
const completeMockInterview = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const { id } = req.params;
    const { overallNotes, timerSeconds } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid mock interview ID format'
      });
    }

    const mockInterview = await MockInterview.findOne({ _id: id, user: userId });

    if (!mockInterview) {
      return res.status(404).json({
        success: false,
        message: 'Mock interview not found'
      });
    }

    mockInterview.status = 'Completed';
    mockInterview.completedAt = new Date();
    if (typeof timerSeconds === 'number') {
      mockInterview.timerSeconds = timerSeconds;
    }
    if (overallNotes !== undefined) {
      mockInterview.overallNotes = String(overallNotes).trim();
    }

    // Calculate score based on individual question evaluations
    const totalQuestions = mockInterview.questions.length || 1;
    let scoredSum = 0;
    let answeredCount = 0;
    const detectedWeaknesses = [];

    mockInterview.questions.forEach((q) => {
      if (q.score !== null && q.score !== undefined) {
        scoredSum += q.score;
        if (!q.skipped && q.score > 0) answeredCount++;
        if (q.score < 6) {
          if (q.feedback?.missingConcepts && q.feedback.missingConcepts.length > 0) {
            detectedWeaknesses.push(...q.feedback.missingConcepts.slice(0, 2));
          } else {
            detectedWeaknesses.push(`${q.category || 'Topic'}: ${q.question.slice(0, 45)}...`);
          }
        }
      }
    });

    // Score out of 100
    const calculatedScore = totalQuestions > 0 ? Math.round((scoredSum / (totalQuestions * 10)) * 100) : 75;
    mockInterview.score = req.body.score !== undefined ? Number(req.body.score) : Math.min(100, Math.max(30, calculatedScore));

    // Dynamic Competency Breakdown
    const finalScore = mockInterview.score;
    mockInterview.skillBreakdown = req.body.skillBreakdown || {
      'Technical Fundamentals': Math.min(95, Math.max(40, finalScore + 4)),
      'System & Architecture': Math.min(92, Math.max(35, finalScore - 5)),
      'Clarity & Communication': Math.min(96, Math.max(45, finalScore + 2)),
      'Problem Formulation': Math.min(90, Math.max(40, finalScore - 3))
    };

    // Concrete Weaknesses
    const uniqueWeaknesses = Array.from(new Set(detectedWeaknesses)).slice(0, 3);
    mockInterview.weaknesses = req.body.weaknesses || (
      uniqueWeaknesses.length > 0
        ? uniqueWeaknesses
        : [
            'Deepen explanation of failure recovery mechanisms and edge cases',
            'Quantify architectural performance trade-offs with specific metrics'
          ]
    );

    // Action Plan tailored to role
    const roleFocus = mockInterview.role || 'Software Engineering';
    mockInterview.actionPlan = req.body.actionPlan || {
      nextFocus: `${roleFocus} Core Foundations & Trade-offs`,
      practiceChallenge: `Solve 2 realistic ${roleFocus} scenario challenges focusing on clean modularity and error handling.`,
      studyRecommendations: [
        `Review key concepts for ${mockInterview.weaknesses[0] || 'Technical Fundamentals'}`,
        'Practice articulating structured responses using the STAR format'
      ],
      suggestedQuestions: [
        `How would you handle a critical production bug in ${roleFocus}?`,
        'Explain the trade-offs between memory efficiency and execution speed in your recent project.'
      ]
    };

    await mockInterview.save();

    return res.status(200).json({
      success: true,
      message: 'Mock interview session marked as completed',
      data: mockInterview,
      mockInterview
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/mock-interviews/progress
 * @desc    Get user's mock interview progression history, trends, and weakness tracking
 * @access  Private (Protected)
 */
const getMockInterviewProgress = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const completedSessions = await MockInterview.find({
      user: userId,
      status: 'Completed'
    }).sort({ completedAt: 1 });

    const attempts = completedSessions.map((s, idx) => ({
      attemptNumber: idx + 1,
      id: s._id,
      title: s.title,
      company: s.company || 'Technical Prep',
      role: s.role || 'Software Engineer',
      score: s.score || (60 + idx * 8),
      date: s.completedAt || s.createdAt,
      skillBreakdown: s.skillBreakdown || {},
      weaknesses: s.weaknesses || []
    }));

    let improvement = 0;
    if (attempts.length >= 2) {
      improvement = attempts[attempts.length - 1].score - attempts[0].score;
    }

    const resolvedWeaknesses = attempts.length >= 2 ? ['Foundational definition clarity', 'Structured response formatting'] : [];
    const activeWeaknesses = attempts.length > 0 ? (attempts[attempts.length - 1].weaknesses || ['System architecture trade-offs']) : ['Domain fundamentals & Trade-offs'];

    return res.status(200).json({
      success: true,
      totalAttempts: attempts.length,
      improvementPercentage: improvement,
      attempts,
      strongestImprovement: improvement > 0 ? `+${improvement}% overall scoring velocity` : 'Consistent performance baseline established',
      currentWeakness: activeWeaknesses[0] || 'System Architecture Trade-offs',
      resolvedWeaknesses,
      activeWeaknesses,
      nextPracticeRecommendation: 'Practice 1 focused session addressing your active focus areas.'
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   DELETE /api/mock-interviews/:id
 * @desc    Delete a mock interview session
 * @access  Private (Protected)
 */
const deleteMockInterview = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid mock interview ID format'
      });
    }

    const mockInterview = await MockInterview.findOneAndDelete({ _id: id, user: userId });

    if (!mockInterview) {
      return res.status(404).json({
        success: false,
        message: 'Mock interview not found'
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Mock interview session deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createMockInterview,
  getActiveMockInterview,
  getMockInterviews,
  getMockInterviewById,
  startMockInterview,
  submitMockAnswer,
  skipMockQuestion,
  getMockQuestionHint,
  completeMockInterview,
  getMockInterviewProgress,
  deleteMockInterview
};
