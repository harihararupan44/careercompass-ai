const prepWorkspaceEngine = require('../services/prepWorkspaceEngine');
const PrepProgress = require('../models/PrepProgress');

/**
 * @desc Get all companies with search, filtering, and pagination
 * @route GET /api/company-prep/companies
 * @access Public / Authenticated
 */
exports.getCompanies = async (req, res) => {
  try {
    const { search, industry, hiringCategory, page, limit } = req.query;
    const result = await prepWorkspaceEngine.getCompanies({
      search,
      industry,
      hiringCategory,
      page,
      limit
    });

    res.status(200).json({
      success: true,
      count: result.companies.length,
      data: result.companies,
      pagination: result.pagination,
      filters: result.filters
    });
  } catch (err) {
    console.error('Error fetching companies:', err);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch companies',
      error: err.message
    });
  }
};

/**
 * @desc Get all job roles with search, filtering, and pagination
 * @route GET /api/company-prep/roles
 * @access Public / Authenticated
 */
exports.getRoles = async (req, res) => {
  try {
    const { search, jobFamily, page, limit } = req.query;
    const result = await prepWorkspaceEngine.getRoles({
      search,
      jobFamily,
      page,
      limit
    });

    res.status(200).json({
      success: true,
      count: result.roles.length,
      data: result.roles,
      pagination: result.pagination,
      filters: result.filters
    });
  } catch (err) {
    console.error('Error fetching job roles:', err);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch job roles',
      error: err.message
    });
  }
};

/**
 * @desc Get tailored preparation workspace for a Company + Role pair
 * @route GET /api/company-prep/workspace
 * @access Public / Authenticated (Tailored with resume/profile if logged in)
 */
exports.getWorkspace = async (req, res) => {
  try {
    const { company, role, difficulty } = req.query;

    if (!company || !role) {
      return res.status(400).json({
        success: false,
        message: 'Both company and role query parameters are required'
      });
    }

    const userId = req.user ? req.user.id || req.user._id : null;
    const workspace = await prepWorkspaceEngine.getPrepWorkspace({
      companyIdentifier: company,
      roleIdentifier: role,
      difficulty: difficulty || 'Beginner / Fresher',
      userId
    });

    res.status(200).json({
      success: true,
      data: workspace
    });
  } catch (err) {
    console.error('Error loading prep workspace:', err);
    res.status(500).json({
      success: false,
      message: 'Failed to load prep workspace',
      error: err.message
    });
  }
};

/**
 * @desc Save or update user preparation progress (checklist, notes, completed items)
 * @route POST /api/company-prep/progress
 * @access Authenticated
 */
exports.saveProgress = async (req, res) => {
  try {
    const userId = req.user ? req.user.id || req.user._id : null;
    if (!userId) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required to save progress'
      });
    }

    const { company, role, checkedSkills, completedTopics, completedQuestions, personalNotes, targetDate } = req.body;
    if (!company || !role) {
      return res.status(400).json({
        success: false,
        message: 'Company and Role are required'
      });
    }

    const progress = await prepWorkspaceEngine.saveUserProgress(userId, {
      company,
      role,
      checkedSkills,
      completedTopics,
      completedQuestions,
      personalNotes,
      targetDate
    });

    res.status(200).json({
      success: true,
      message: 'Preparation progress saved successfully',
      data: progress
    });
  } catch (err) {
    console.error('Error saving prep progress:', err);
    res.status(500).json({
      success: false,
      message: 'Failed to save preparation progress',
      error: err.message
    });
  }
};

/**
 * @desc Get user preparation progress for a company + role
 * @route GET /api/company-prep/progress
 * @access Authenticated
 */
exports.getProgress = async (req, res) => {
  try {
    const userId = req.user ? req.user.id || req.user._id : null;
    if (!userId) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required to get progress'
      });
    }

    const { company, role } = req.query;
    if (!company || !role) {
      return res.status(400).json({
        success: false,
        message: 'Company and Role parameters are required'
      });
    }

    const progress = await PrepProgress.findOne({
      user: userId,
      company: new RegExp(`^${company.trim()}$`, 'i'),
      role: new RegExp(`^${role.trim()}$`, 'i')
    });

    res.status(200).json({
      success: true,
      data: progress || {
        checkedSkills: [],
        completedTopics: [],
        completedQuestions: [],
        personalNotes: '',
        readinessScore: 0
      }
    });
  } catch (err) {
    console.error('Error fetching prep progress:', err);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch preparation progress',
      error: err.message
    });
  }
};

/**
 * @desc Generate dynamic, non-repeating interview questions on demand
 * @route POST /api/company-prep/questions/generate
 * @access Public / Authenticated
 */
exports.generateQuestions = async (req, res) => {
  try {
    const { companyName, roleTitle, category, difficulty, count, existingQuestions } = req.body;

    if (!companyName || !roleTitle) {
      return res.status(400).json({
        success: false,
        message: 'Company name and Role title are required'
      });
    }

    const questions = await prepWorkspaceEngine.generateDynamicQuestions({
      companyName,
      roleTitle,
      category: category || 'Technical',
      difficulty: difficulty || 'Intermediate',
      count: parseInt(count, 10) || 3,
      existingQuestions: Array.isArray(existingQuestions) ? existingQuestions : []
    });

    res.status(200).json({
      success: true,
      count: questions.length,
      data: questions
    });
  } catch (err) {
    console.error('Error generating dynamic questions:', err);
    res.status(500).json({
      success: false,
      message: 'Failed to generate dynamic questions',
      error: err.message
    });
  }
};
