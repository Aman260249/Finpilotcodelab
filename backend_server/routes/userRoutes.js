// routes/userRoutes.js
const express = require('express');
const router = express.Router();
const { deleteUserProfile } = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');

// Route path should be '/profile'
router.delete('/profile', protect, deleteUserProfile);

module.exports = router;