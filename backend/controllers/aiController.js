const mongoose = require('mongoose');
const Resume = require('../models/Resume');
const Profile = require('../models/Profile');
const Job = require('../models/Job');
const MockInterview = require('../models/MockInterview');
const JdAnalysis = require('../models/JdAnalysis');
const aiService = require('../services/aiService');
const { validateJobDescription, USER_FACING_ERROR_MESSAGE } = require('../utils/jdValidator');

/**
 * 1. POST /api/ai/resume/analyze
 * @desc Analyze candidate resume using AI intelligence
 * @access Private (JWT Auth)
 */
const analyzeResumeHandler = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const { resumeId } = req.body;

    let resume = null;
    if (resumeId) {
      if (!mongoose.Types.ObjectId.isValid(resumeId)) {
        return res.status(400).json({ success: false, message: 'Invalid resume ID format' });
      }
      resume = await Resume.findOne({ _id: resumeId, user: userId });
      if (!resume) {
        return res.status(404).json({ success: false, message: 'Resume not found or unauthorized' });
      }
    } else {
      resume = await Resume.findOne({ user: userId, isActive: true }) || await Resume.findOne({ user: userId });
    }

    if (!resume) {
      return res.status(404).json({
        success: false,
        message: 'No resume found for this user. Please create or upload a resume first.'
      });
    }

    // Safe debugging log (no secrets or sensitive tokens)
    console.log("Resume being analyzed:", {
      id: resume._id,
      title: resume.title,
      summary: resume.summary,
      skills: resume.skills,
      experience: resume.experience,
      projects: resume.projects
    });

    const analysis = await aiService.analyzeResume(resume);

    return res.status(200).json({
      success: true,
      data: analysis
    });
  } catch (error) {
    next(error);
  }
};

/**
 * 2. POST /api/ai/resume/improve
 * @desc Generate tailored improvements for specific resume section without overwriting
 * @access Private (JWT Auth)
 */
const improveResumeHandler = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const { resumeId, section = 'summary', content } = req.body;

    let resume = null;
    if (resumeId) {
      if (!mongoose.Types.ObjectId.isValid(resumeId)) {
        return res.status(400).json({ success: false, message: 'Invalid resume ID format' });
      }
      resume = await Resume.findOne({ _id: resumeId, user: userId });
      if (!resume) {
        return res.status(404).json({ success: false, message: 'Resume not found or unauthorized' });
      }
    } else {
      resume = await Resume.findOne({ user: userId, isActive: true }) || await Resume.findOne({ user: userId });
    }

    const profile = await Profile.findOne({ user: userId });
    const targetRole = profile?.targetRole || 'Software Engineer';
    const skills = resume?.skills || profile?.skills || [];

    const sectionContent = content || (resume ? resume[section] || resume.summary : '');

    const improvement = await aiService.improveResumeSection(section, sectionContent, targetRole, skills);

    return res.status(200).json({
      success: true,
      data: improvement
    });
  } catch (error) {
    next(error);
  }
};

/**
 * 3. POST /api/ai/job/analyze
 * @desc Analyze technical job description for core requirements, keywords & responsibilities
 * @access Private (JWT Auth)
 */
const analyzeJobHandler = async (req, res, next) => {
  try {
    const { jobId, jobDescription, title, company } = req.body;

    let jobObj = {
      title: title || 'Software Engineer',
      company: company || 'Technology Company',
      description: jobDescription || ''
    };

    if (jobId) {
      if (!mongoose.Types.ObjectId.isValid(jobId)) {
        return res.status(400).json({ success: false, message: 'Invalid job ID format' });
      }
      const dbJob = await Job.findById(jobId);
      if (!dbJob) {
        return res.status(404).json({ success: false, message: 'Job not found' });
      }
      jobObj = {
        title: dbJob.title,
        company: dbJob.company,
        description: dbJob.description,
        skills: dbJob.skills,
        experience: dbJob.experienceLevel
      };
    }

    if (!jobObj.description && !jobObj.title) {
      return res.status(400).json({
        success: false,
        message: 'Job ID or job description text is required'
      });
    }

    const analysis = await aiService.analyzeJob(jobObj);

    return res.status(200).json({
      success: true,
      data: analysis
    });
  } catch (error) {
    next(error);
  }
};

/**
 * 4. POST /api/ai/job/match
 * @desc Compare candidate resume against job requirements with deterministic scoring & AI insights
 * @access Private (JWT Auth)
 */
const matchResumeJobHandler = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const { resumeId, jobId, jobDescription, jobTitle, company, resumeData, jobData, useProfile } = req.body;

    // 1. Resolve and validate Job Description first
    let jobObj = {
      title: jobTitle || jobData?.title || 'Software Engineer',
      company: company || jobData?.company || 'Target Company',
      description: (jobDescription || jobData?.description || jobData?.requirements || '').trim(),
      skills: Array.isArray(jobData?.skills) ? jobData.skills : []
    };

    if (jobId) {
      if (!mongoose.Types.ObjectId.isValid(jobId)) {
        return res.status(400).json({ success: false, message: 'Invalid job ID format' });
      }
      const dbJob = await Job.findById(jobId);
      if (!dbJob) {
        return res.status(404).json({ success: false, message: 'Job not found' });
      }
      jobObj = {
        title: dbJob.title,
        company: dbJob.company,
        description: (dbJob.description || '').trim(),
        skills: dbJob.skills || []
      };
    }

    // STRICT JOB DESCRIPTION VALIDATION
    const jdValidation = validateJobDescription(jobObj.description);
    if (!jdValidation.isValid) {
      return res.status(400).json({
        success: false,
        isInvalidJd: true,
        matchScore: 0,
        message: USER_FACING_ERROR_MESSAGE,
        reason: jdValidation.reason
      });
    }

    // 2. Resolve and validate Candidate Resume Context
    let resume = null;
    let selectedResumeRecord = null;
    const isProfileContext = resumeId === 'profile' || useProfile === true;

    if (isProfileContext) {
      const userProfile = await Profile.findOne({ user: userId });
      const clientSkills = Array.isArray(resumeData?.skills)
        ? resumeData.skills.map(s => typeof s === 'object' ? s.name : s).filter(Boolean)
        : [];
      const dbSkills = (userProfile && Array.isArray(userProfile.skills))
        ? userProfile.skills.map(s => typeof s === 'object' ? s.name : s).filter(Boolean)
        : [];
      const mergedSkills = Array.from(new Set([...dbSkills, ...clientSkills]));

      const clientExp = Array.isArray(resumeData?.experience) ? resumeData.experience : [];
      const dbExp = (userProfile && Array.isArray(userProfile.experience)) ? userProfile.experience : [];
      const mergedExp = dbExp.length > 0 ? dbExp : clientExp;

      const clientProj = Array.isArray(resumeData?.projects) ? resumeData.projects : [];
      const dbProj = (userProfile && Array.isArray(userProfile.projects)) ? userProfile.projects : [];
      const mergedProj = dbProj.length > 0 ? dbProj : clientProj;

      const clientEdu = Array.isArray(resumeData?.education) ? resumeData.education : [];
      const dbEdu = (userProfile && Array.isArray(userProfile.education)) ? userProfile.education : [];
      const mergedEdu = dbEdu.length > 0 ? dbEdu : clientEdu;

      const summary = userProfile?.bio || resumeData?.summary || '';

      if (mergedSkills.length === 0 && !summary && mergedExp.length === 0 && mergedProj.length === 0) {
        return res.status(400).json({
          success: false,
          isResumeValid: false,
          matchScore: 0,
          message: 'The selected profile contains no skills or experience. Please update your profile or select a resume.'
        });
      }
      resume = {
        title: userProfile?.name ? `${userProfile.name} Profile` : (resumeData?.title || 'Candidate Profile'),
        summary,
        skills: mergedSkills,
        experience: mergedExp,
        projects: mergedProj,
        education: mergedEdu,
        documentType: 'profile'
      };
    } else if (resumeId) {
      if (!mongoose.Types.ObjectId.isValid(resumeId)) {
        return res.status(400).json({ success: false, message: 'Invalid resume ID format' });
      }
      selectedResumeRecord = await Resume.findOne({ _id: resumeId, user: userId });
      if (!selectedResumeRecord) {
        return res.status(404).json({ success: false, message: 'Selected resume not found or unauthorized' });
      }
      resume = selectedResumeRecord;
    } else if (resumeData && typeof resumeData === 'object' && (Array.isArray(resumeData.skills) || resumeData.rawText)) {
      resume = resumeData;
    } else {
      resume = await Resume.findOne({ user: userId, isActive: true }) || await Resume.findOne({ user: userId });
    }

    if (!resume) {
      return res.status(400).json({
        success: false,
        isResumeValid: false,
        matchScore: 0,
        message: 'No resume selected. Please select or upload a resume before matching.'
      });
    }

    // Verify resume readability / content
    const hasSkills = Array.isArray(resume.skills) && resume.skills.length > 0;
    const hasRawText = resume.rawText && typeof resume.rawText === 'string' && resume.rawText.trim().length >= 20;
    const hasExp = Array.isArray(resume.experience) && resume.experience.length > 0;
    const hasProj = Array.isArray(resume.projects) && resume.projects.length > 0;
    const hasEdu = Array.isArray(resume.education) && resume.education.length > 0;

    if (!hasSkills && !hasRawText && !hasExp && !hasProj && !hasEdu) {
      return res.status(400).json({
        success: false,
        isResumeValid: false,
        matchScore: 0,
        message: 'The selected resume contains no readable content or extractable skills. Please select or upload a valid resume.'
      });
    }

    const matchResult = await aiService.matchResumeToJob(resume, jobObj);

    // Persist analysis in database isolated strictly by authenticated userId
    const analysisId = new mongoose.Types.ObjectId().toString();
    const dataSourceLabel = resume._id ? `resume:${resume.title || resume.fileName || 'Resume'}` : 'profile:active_skills';

    try {
      const savedRecord = await JdAnalysis.create({
        user: userId,
        jobTitle: jobObj.title,
        targetRole: matchResult.targetRole || jobObj.title,
        company: jobObj.company,
        jobDescription: jobObj.description,
        resumeId: resume._id || null,
        resumeTitle: resume.title || resume.fileName || 'Active Profile',
        dataSource: dataSourceLabel,
        matchScore: matchResult.matchScore,
        confidence: matchResult.confidence,
        roleDifficulty: matchResult.roleDifficulty,
        matchedSkills: matchResult.matchedSkills,
        directMatches: matchResult.directMatches || [],
        partialMatches: matchResult.partialMatches || [],
        categoryBreakdown: matchResult.categoryBreakdown || {},
        missingRequiredSkills: matchResult.missingRequiredSkills,
        missingPreferredSkills: matchResult.missingPreferredSkills,
        softSkillsMatched: matchResult.softSkillsMatched,
        softSkillsMissing: matchResult.softSkillsMissing,
        scoreBreakdown: matchResult.scoreBreakdown,
        recommendations: matchResult.recommendations,
        learningRoadmap: matchResult.learningRoadmap,
        summary: matchResult.summary,
        analysisId
      });

      matchResult.analysisId = savedRecord.analysisId;
      matchResult.id = savedRecord._id;
      matchResult.createdAt = savedRecord.createdAt;
      matchResult.dataSource = savedRecord.dataSource;
      matchResult.resumeTitle = savedRecord.resumeTitle;
    } catch (saveErr) {
      console.warn('Could not persist JdAnalysis record:', saveErr.message);
      matchResult.analysisId = analysisId;
      matchResult.createdAt = new Date().toISOString();
      matchResult.dataSource = dataSourceLabel;
    }

    return res.status(200).json({
      success: true,
      data: matchResult
    });
  } catch (error) {
    next(error);
  }
};

/**
 * 4b. GET /api/ai/job/history
 * @desc Retrieve authenticated user's JD analysis history
 * @access Private (JWT Auth)
 */
const getJdAnalysisHistoryHandler = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const history = await JdAnalysis.find({ user: userId })
      .sort({ createdAt: -1 })
      .limit(20)
      .lean();

    return res.status(200).json({
      success: true,
      count: history.length,
      data: history
    });
  } catch (error) {
    next(error);
  }
};

/**
 * 4c. GET /api/ai/job/history/:id
 * @desc Retrieve a specific JD analysis by ID with cross-user isolation
 * @access Private (JWT Auth)
 */
const getJdAnalysisByIdHandler = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const { id } = req.params;

    const isObjId = mongoose.Types.ObjectId.isValid(id);
    const record = await JdAnalysis.findOne({
      user: userId,
      $or: [
        ...(isObjId ? [{ _id: id }] : []),
        { analysisId: id }
      ]
    }).lean();

    if (!record) {
      return res.status(404).json({ success: false, message: 'Analysis not found or unauthorized' });
    }

    return res.status(200).json({
      success: true,
      data: record
    });
  } catch (error) {
    next(error);
  }
};

/**
 * 5. POST /api/ai/career/skill-gap
 * @desc Evaluate candidate skills against target role and generate learning roadmap
 * @access Private (JWT Auth)
 */
const analyzeSkillGapHandler = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const { targetRole: reqTargetRole, currentSkills: reqSkills } = req.body;

    const [profile, resume] = await Promise.all([
      Profile.findOne({ user: userId }),
      Resume.findOne({ user: userId, isActive: true }) || Resume.findOne({ user: userId })
    ]);

    const targetRole = reqTargetRole || profile?.targetRole || 'Full Stack Developer';
    const currentSkills = reqSkills || profile?.skills || resume?.skills || ['JavaScript', 'Node.js', 'React'];

    const gapResult = await aiService.analyzeSkillGap(targetRole, currentSkills, profile);

    return res.status(200).json({
      success: true,
      data: gapResult
    });
  } catch (error) {
    next(error);
  }
};

/**
 * 6. POST /api/ai/career/recommendations
 * @desc Generate tailored career recommendations based on Profile & Resume
 * @access Private (JWT Auth)
 */
const getCareerRecommendationsHandler = async (req, res, next) => {
  try {
    const userId = req.user._id;

    const [profile, resume] = await Promise.all([
      Profile.findOne({ user: userId }),
      Resume.findOne({ user: userId, isActive: true }) || Resume.findOne({ user: userId })
    ]);

    const recommendations = await aiService.getCareerRecommendations(profile, resume);

    return res.status(200).json({
      success: true,
      data: recommendations
    });
  } catch (error) {
    next(error);
  }
};

/**
 * 7. POST /api/ai/interview/questions
 * @desc Generate realistic interview questions tailored to a specific job
 * @access Private (JWT Auth)
 */
const generateInterviewQuestionsHandler = async (req, res, next) => {
  try {
    const { jobId, jobTitle, interviewType = 'Technical', count = 5 } = req.body;

    let jobObj = {
      title: jobTitle || 'Software Engineer',
      company: 'Tech Company',
      description: ''
    };

    if (jobId) {
      if (!mongoose.Types.ObjectId.isValid(jobId)) {
        return res.status(400).json({ success: false, message: 'Invalid job ID format' });
      }
      const dbJob = await Job.findById(jobId);
      if (dbJob) {
        jobObj = {
          title: dbJob.title,
          company: dbJob.company,
          description: dbJob.description,
          skills: dbJob.skills
        };
      }
    }

    if (count !== undefined) {
      const numCount = parseInt(count, 10);
      if (isNaN(numCount) || numCount < 1 || numCount > 20) {
        return res.status(400).json({
          success: false,
          message: 'Question count must be an integer between 1 and 20'
        });
      }
    }

    const safeCount = Math.min(20, Math.max(1, parseInt(count, 10) || 5));
    const questionsResult = await aiService.generateInterviewQuestions(jobObj, interviewType, safeCount);

    return res.status(200).json({
      success: true,
      data: questionsResult
    });
  } catch (error) {
    next(error);
  }
};

/**
 * 8. POST /api/ai/interview/feedback
 * @desc Evaluate individual candidate interview response
 * @access Private (JWT Auth)
 */
const evaluateInterviewFeedbackHandler = async (req, res, next) => {
  try {
    const { question, answer, interviewType = 'Technical' } = req.body;

    if (!question || !question.trim()) {
      return res.status(400).json({ success: false, message: 'Interview question is required' });
    }
    if (!answer || !answer.trim()) {
      return res.status(400).json({ success: false, message: 'Candidate answer is required' });
    }

    const feedback = await aiService.evaluateInterviewAnswer(question.trim(), answer.trim(), interviewType);

    return res.status(200).json({
      success: true,
      data: feedback
    });
  } catch (error) {
    next(error);
  }
};

/**
 * 9. POST /api/ai/mock-interview/feedback
 * @desc Generate comprehensive AI feedback report for completed mock interview session
 * @access Private (JWT Auth)
 */
const evaluateMockInterviewSessionHandler = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const { mockInterviewId } = req.body;

    if (!mockInterviewId) {
      return res.status(400).json({ success: false, message: 'mockInterviewId is required' });
    }

    if (!mongoose.Types.ObjectId.isValid(mockInterviewId)) {
      return res.status(400).json({ success: false, message: 'Invalid mockInterviewId format' });
    }

    const session = await MockInterview.findById(mockInterviewId);
    if (!session) {
      return res.status(404).json({ success: false, message: 'Mock interview session not found' });
    }

    if (session.user.toString() !== userId.toString()) {
      return res.status(403).json({ success: false, message: 'Unauthorized access to this mock interview session' });
    }

    const qaList = (session.questions || []).map((q) => ({
      question: q.question,
      answer: q.userAnswer || ''
    }));

    const sessionFeedback = await aiService.evaluateMockInterviewSession(session, qaList);

    return res.status(200).json({
      success: true,
      data: sessionFeedback
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  analyzeResumeHandler,
  improveResumeHandler,
  analyzeJobHandler,
  matchResumeJobHandler,
  getJdAnalysisHistoryHandler,
  getJdAnalysisByIdHandler,
  analyzeSkillGapHandler,
  getCareerRecommendationsHandler,
  generateInterviewQuestionsHandler,
  evaluateInterviewFeedbackHandler,
  evaluateMockInterviewSessionHandler
};
