const express = require('express');
const { protect, authorize } = require('../middleware/authMiddleware');
const { createFilm, getAllFilms, getFilm, updateFilm, deleteFilm } = require('../controllers/filmController');

const router = express.Router();

router.post('/', protect, authorize('producer'), createFilm); // Только продюсер добавляет
router.get('/', getAllFilms); // Все видят
router.get('/:id', getFilm);
router.put('/:id', protect, authorize('producer'), updateFilm); // Только продюсер обновляет
router.delete('/:id', protect, authorize('producer'), deleteFilm); // Только продюсер удаляет

module.exports = router;