const HiredJourney = require('../models/HiredJourney');

/**
 * @desc Get all Hired Journeys (with filters & search)
 * @route GET /api/hired-journeys
 * @access Public / Authenticated
 */
exports.getHiredJourneys = async (req, res) => {
  try {
    const { company, role, skill, search } = req.query;
    const query = {};

    if (company) query.company = new RegExp(company, 'i');
    if (role) query.role = new RegExp(role, 'i');
    if (skill) {
      query.$or = [
        { skillsAtStart: new RegExp(skill, 'i') },
        { skillsLearned: new RegExp(skill, 'i') },
        { criticalSuccessFactors: new RegExp(skill, 'i') }
      ];
    }

    if (search) {
      query.$or = [
        { candidateName: new RegExp(search, 'i') },
        { company: new RegExp(search, 'i') },
        { role: new RegExp(search, 'i') },
        { startingBackground: new RegExp(search, 'i') },
        { adviceForCandidates: new RegExp(search, 'i') }
      ];
    }

    const journeys = await HiredJourney.find(query).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: journeys.length,
      journeys
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch hired journeys',
      error: err.message
    });
  }
};

/**
 * @desc Get single Hired Journey by ID
 * @route GET /api/hired-journeys/:id
 * @access Public / Authenticated
 */
exports.getHiredJourneyById = async (req, res) => {
  try {
    const journey = await HiredJourney.findById(req.params.id);
    if (!journey) {
      return res.status(404).json({ success: false, message: 'Hired Journey not found' });
    }

    res.status(200).json({
      success: true,
      journey
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch hired journey',
      error: err.message
    });
  }
};

/**
 * @desc Share a new Hired Journey (Community submission)
 * @route POST /api/hired-journeys
 * @access Authenticated
 */
exports.createHiredJourney = async (req, res) => {
  try {
    const journeyData = {
      ...req.body,
      user: req.user ? req.user.id : undefined,
      candidateName: req.body.candidateName || req.user?.name || 'Anonymous Peer',
      avatar: req.body.avatar || req.user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'
    };

    const journey = await HiredJourney.create(journeyData);

    res.status(201).json({
      success: true,
      message: 'Your Hired Journey was shared with the CareerIQ community!',
      journey
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      message: 'Failed to share hired journey',
      error: err.message
    });
  }
};

/**
 * @desc Upvote / Like a Hired Journey
 * @route POST /api/hired-journeys/:id/like
 * @access Authenticated
 */
exports.likeHiredJourney = async (req, res) => {
  try {
    const journey = await HiredJourney.findByIdAndUpdate(
      req.params.id,
      { $inc: { likesCount: 1 } },
      { new: true }
    );

    if (!journey) {
      return res.status(404).json({ success: false, message: 'Hired journey not found' });
    }

    res.status(200).json({
      success: true,
      likesCount: journey.likesCount
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: 'Failed to like journey',
      error: err.message
    });
  }
};
