const express = require('express');
const { protect, authorize } = require('../middleware/authMiddleware');
const { createScript, addFeedback, approveScript, updateFinal } = require('../controllers/scriptController');

const router = express.Router();

router.post('/', protect, authorize('scriptwriter'), createScript);
router.post('/feedback', protect, authorize('customer'), addFeedback);
router.put('/:scriptId/approve', protect, authorize('customer'), approveScript);
router.put('/:applicationId/final', protect, authorize('director'), updateFinal);

module.exports = router;