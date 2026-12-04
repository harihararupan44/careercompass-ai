const express = require('express');
const router = express.Router();
const { getMarketSkillDemand } = require('../controllers/marketSkillController');
const { optionalAuth } = require('../middleware/authMiddleware');

router.get('/', optionalAuth, getMarketSkillDemand);

module.exports = router;
