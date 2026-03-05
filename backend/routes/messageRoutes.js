import express from 'express';
import { getMessageHistory, searchMessages, getAllUsers } from '../controllers/messageController.js';
import { chatWithAI } from '../ai_helper.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = express.Router();

// GET api/messages/users
router.get('/users', authMiddleware, getAllUsers);

// GET api/messages/history/:contactId
router.get('/history/:contactId', authMiddleware, getMessageHistory);

// GET api/messages/search?query=...
router.get('/search', authMiddleware, searchMessages);

// POST api/messages/ai-chat
router.post('/ai-chat', authMiddleware, chatWithAI);

export default router;
