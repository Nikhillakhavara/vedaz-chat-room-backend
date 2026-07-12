import { Request, Response } from 'express';
import { getMessages, addMessage, markAllAsRead } from '../services/db';
import { Message } from '../types';

export function getChatHistory(req: Request, res: Response) {
  try {
    const messages = getMessages();
    res.json({ success: true, messages });
  } catch (error) {
    console.error('Failed to retrieve chat history:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch messages' });
  }
}

export function createMessage(req: Request, res: Response) {
  try {
    const { username, text } = req.body;
    if (!username || !text || text.trim() === '') {
      return res.status(400).json({ success: false, error: 'Username and text are required' });
    }

    const newMessage: Message = {
      id: Math.random().toString(36).substring(2, 11),
      username: username.trim(),
      text: text.trim(),
      timestamp: new Date().toISOString(),
      status: 'sent'
    };

    addMessage(newMessage);

    // Get Socket.io instance from Express App and broadcast
    const io = req.app.get('io');
    if (io) {
      io.emit('message:received', newMessage);
    }

    res.status(201).json({ success: true, message: newMessage });
  } catch (error) {
    console.error('Failed to save message:', error);
    res.status(500).json({ success: false, error: 'Failed to save message' });
  }
}

export function markMessagesAsRead(req: Request, res: Response) {
  try {
    const { username } = req.body;
    if (!username) {
      return res.status(400).json({ success: false, error: 'Username is required' });
    }

    markAllAsRead(username);

    // Get Socket.io instance from Express App and broadcast
    const io = req.app.get('io');
    if (io) {
      io.emit('messages:marked_read', { username });
    }

    res.json({ success: true });
  } catch (error) {
    console.error('Failed to mark messages as read:', error);
    res.status(500).json({ success: false, error: 'Failed to mark messages as read' });
  }
}
