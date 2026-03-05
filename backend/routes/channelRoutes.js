import express from 'express';
import { getChannels, createChannel, joinChannel, getChannelMessages } from '../controllers/channelController.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', authMiddleware, getChannels);
router.post('/', authMiddleware, createChannel);
router.post('/:id/join', authMiddleware, joinChannel);
router.get('/:id/messages', authMiddleware, getChannelMessages);

export default router;
