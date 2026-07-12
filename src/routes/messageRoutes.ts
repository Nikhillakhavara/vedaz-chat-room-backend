import { Router } from 'express';
import { getChatHistory, createMessage, markMessagesAsRead } from '../controllers/messageController';

const router = Router();

router.get('/messages', getChatHistory);
router.post('/messages', createMessage);
router.post('/messages/read', markMessagesAsRead);

export default router;
