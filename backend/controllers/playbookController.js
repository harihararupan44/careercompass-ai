const CompanyPlaybook = require('../models/CompanyPlaybook');

/**
 * @desc Get all company preparation playbooks (with search & filter)
 * @route GET /api/company-playbooks
 * @access Public / Authenticated
 */
exports.getPlaybooks = async (req, res) => {
  try {
    const { company, role, difficulty, search } = req.query;
    const query = {};

    if (company) query.company = new RegExp(company, 'i');
    if (role) query.role = new RegExp(role, 'i');
    if (difficulty) query.difficulty = difficulty;

    if (search) {
      query.$or = [
        { company: new RegExp(search, 'i') },
        { role: new RegExp(search, 'i') },
        { techStack: new RegExp(search, 'i') }
      ];
    }

    const playbooks = await CompanyPlaybook.find(query).sort({ company: 1, role: 1 });

    res.status(200).json({
      success: true,
      count: playbooks.length,
      data: playbooks,
      playbooks
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch company playbooks',
      error: err.message
    });
  }
};

/**
 * @desc Get a single playbook by ID or (company + role)
 * @route GET /api/company-playbooks/:id
 * @access Public / Authenticated
 */
exports.getPlaybookById = async (req, res) => {
  try {
    let playbook;
    if (req.params.id.match(/^[0-9a-fA-F]{24}$/)) {
      playbook = await CompanyPlaybook.findById(req.params.id);
    } else {
      // Lookup by company name slug
      playbook = await CompanyPlaybook.findOne({
        company: new RegExp(`^${req.params.id}$`, 'i')
      });
    }

    if (!playbook) {
      return res.status(404).json({
        success: false,
        message: 'Company playbook not found'
      });
    }

    res.status(200).json({
      success: true,
      data: playbook,
      playbook
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch company playbook',
      error: err.message
    });
  }
};

/**
 * @desc Calculate User Readiness Score for a specific playbook
 * @route POST /api/company-playbooks/:id/readiness
 * @access Authenticated
 */
exports.calculateReadiness = async (req, res) => {
  try {
    const playbook = await CompanyPlaybook.findById(req.params.id);
    if (!playbook) {
      return res.status(404).json({ success: false, message: 'Playbook not found' });
    }

    const userSkills = req.body.skills || [];
    const requiredSkills = playbook.techStack || [];

    const matched = requiredSkills.filter(reqSkill =>
      userSkills.some(uSkill => uSkill.toLowerCase().includes(reqSkill.toLowerCase()) || reqSkill.toLowerCase().includes(uSkill.toLowerCase()))
    );

    const matchRatio = requiredSkills.length > 0 ? (matched.length / requiredSkills.length) : 0.8;
    const baseScore = Math.round(matchRatio * 70 + 20); // 20-90 scale
    const readinessScore = Math.min(98, Math.max(35, baseScore));

    res.status(200).json({
      success: true,
      readinessScore,
      matchedSkills: matched,
      missingSkills: requiredSkills.filter(s => !matched.includes(s)),
      recommendation: readinessScore >= 75
        ? 'High readiness! Practice mock rounds to build speed.'
        : 'Focus on closing missing core technical topics before the interview.'
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: 'Failed to calculate readiness score',
      error: err.message
    });
  }
};
