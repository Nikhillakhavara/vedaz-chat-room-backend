import { Router } from 'express';
import { getActiveUsers } from '../controllers/userController';

const router = Router();

router.get('/users', getActiveUsers);

export default router;
