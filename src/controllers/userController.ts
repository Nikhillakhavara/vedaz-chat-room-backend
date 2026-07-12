import { Request, Response } from 'express';
import { getActiveUsersList } from '../services/userService';

export function getActiveUsers(req: Request, res: Response) {
  try {
    const users = getActiveUsersList();
    res.json({ success: true, users });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to retrieve online users' });
  }
}
