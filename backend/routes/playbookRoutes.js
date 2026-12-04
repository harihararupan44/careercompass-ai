const express = require('express');
const router = express.Router();
const {
  getPlaybooks,
  getPlaybookById,
  calculateReadiness
} = require('../controllers/playbookController');
const { protect, optionalAuth } = require('../middleware/authMiddleware');
router.get('/', getPlaybooks);
router.get('/:id', getPlaybookById);
router.post('/:id/readiness', optionalAuth, calculateReadiness);

module.exports = router;
