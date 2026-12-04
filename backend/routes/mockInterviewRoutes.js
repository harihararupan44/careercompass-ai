const express = require('express');
const router = express.Router();
const {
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
} = require('../controllers/mockInterviewController');
const { protect } = require('../middleware/authMiddleware');

// All mock interview routes require authentication
router.use(protect);

// Specific sub-action & progression endpoints (must be declared before /:id)
router.get('/progress', getMockInterviewProgress);
router.get('/active', getActiveMockInterview);

router.post('/:id/start', startMockInterview);
router.patch('/:id/answer', submitMockAnswer);
router.post('/:id/skip', skipMockQuestion);
router.get('/:id/hint/:questionIndex', getMockQuestionHint);
router.post('/:id/complete', completeMockInterview);

// Root mock interview endpoints
router.route('/')
  .post(createMockInterview)
  .get(getMockInterviews);

// Single mock interview by ID
router.route('/:id')
  .get(getMockInterviewById)
  .delete(deleteMockInterview);

module.exports = router;
