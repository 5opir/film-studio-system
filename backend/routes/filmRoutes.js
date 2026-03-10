const express = require('express');
const { protect, authorize } = require('../middleware/authMiddleware');
const { createFilm, getAllFilms, getFilm } = require('../controllers/filmController');

const router = express.Router();

router.post('/', protect, authorize('producer'), createFilm); // Только продюсер добавляет
router.get('/', getAllFilms); // Все видят
router.get('/:id', getFilm);

module.exports = router;