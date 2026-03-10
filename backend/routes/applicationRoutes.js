const express = require('express');
const { protect, authorize } = require('../middleware/authMiddleware');
const {
  createApplication,
  getAllApplications,
  getApplication,
  updateApplication,
  deleteApplication
} = require('../controllers/applicationController');

const router = express.Router();

router.post('/', protect, authorize('customer'), createApplication); // Только customer создаёт
router.get('/', protect, getAllApplications); // Только producer видит все
router.get('/:id', protect, getApplication); // Любой авторизованный, но можно уточнить
router.put('/:id', protect, authorize('producer'), updateApplication); // Producer approve/reject
router.delete('/:id', protect, authorize('producer'), deleteApplication);

module.exports = router;