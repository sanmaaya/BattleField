const express = require('express');
const router = express.Router();
const {
  register,
  login,
  getMe,
  getAllUsers,
  updateUserRole,
  toggleBlockUser,
  updateProfile,
  getPlatformStats,
  approveOrganizer
} = require('../controllers/authController');
const { protect, authorize } = require('../middleware/authMiddleware');

// Public routes
router.post('/register', register);
router.post('/login', login);

// Protected routes
router.get('/me', protect, getMe);
router.put('/profile', protect, updateProfile);

// Admin-only routes
router.get('/users', protect, authorize('Admin'), getAllUsers);
router.patch('/users/:id/role', protect, authorize('Admin'), updateUserRole);
router.patch('/users/:id/block', protect, authorize('Admin'), toggleBlockUser);
router.patch('/users/:id/approve', protect, authorize('Admin'), approveOrganizer);
router.get('/stats', protect, authorize('Admin'), getPlatformStats);


module.exports = router;

