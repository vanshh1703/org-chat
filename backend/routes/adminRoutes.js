import express from 'express';
import { getUsers, toggleUserStatus, updateUserRole, getFlaggedMessages, clearFlag, deleteMessage } from '../controllers/adminController.js';
import authMiddleware from '../middleware/authMiddleware.js';
import { checkRole } from '../middleware/roleMiddleware.js';

const router = express.Router();

// Get all users (Admin only)
router.get('/users', authMiddleware, checkRole(['admin']), getUsers);

// Toggle user status (Admin only)
router.put('/users/:id/status', authMiddleware, checkRole(['admin']), toggleUserStatus);

// Update user role (Admin only)
router.put('/users/:id/role', authMiddleware, checkRole(['admin']), updateUserRole);

// Get flagged messages (Admin and Manager)
router.get('/flagged-messages', authMiddleware, checkRole(['admin', 'manager']), getFlaggedMessages);

// Clear message flag (Admin and Manager)
router.put('/messages/:id/clear-flag', authMiddleware, checkRole(['admin', 'manager']), clearFlag);

// Delete message (Admin only)
router.delete('/messages/:id', authMiddleware, checkRole(['admin']), deleteMessage);

export default router;
