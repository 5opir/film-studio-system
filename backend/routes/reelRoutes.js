const express = require('express');
const { protect, authorize } = require('../middleware/authMiddleware');
const { createReel, getAllReels, getReel } = require('../controllers/reelController');

const router = express.Router();

router.post('/', protect, authorize('producer'), createReel); // Только продюсер добавляет
router.get('/', getAllReels); // Все видят
router.get('/:id', getReel);

module.exports = router;