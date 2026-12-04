const express = require('express');
const router = express.Router();
const {
  getHiredJourneys,
  getHiredJourneyById,
  createHiredJourney,
  likeHiredJourney
} = require('../controllers/hiredJourneyController');
const { protect } = require('../middleware/authMiddleware');

router.get('/', getHiredJourneys);
router.get('/:id', getHiredJourneyById);
router.post('/', protect, createHiredJourney);
router.post('/:id/like', protect, likeHiredJourney);

module.exports = router;
