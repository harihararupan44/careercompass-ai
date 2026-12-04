const express = require('express');
const router = express.Router();
const {
  getCompanies,
  getRoles,
  getWorkspace,
  saveProgress,
  getProgress,
  generateQuestions
} = require('../controllers/prepWorkspaceController');
const { protect, optionalAuth } = require('../middleware/authMiddleware');

// Public or optionally authenticated routes
router.get('/companies', optionalAuth, getCompanies);
router.get('/roles', optionalAuth, getRoles);
router.get('/workspace', optionalAuth, getWorkspace);
router.post('/questions/generate', optionalAuth, generateQuestions);

// Protected routes (user progress tracking)
router.get('/progress', protect, getProgress);
router.post('/progress', protect, saveProgress);

module.exports = router;
