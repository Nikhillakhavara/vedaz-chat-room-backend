import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import messageRoutes from './routes/messageRoutes';
import userRoutes from './routes/userRoutes';
import { initDb } from './services/db';

// Load environment variables
dotenv.config();

const app = express();

// Initialize DB
initDb();

// Configure CORS
const CLIENT_URL = process.env.CLIENT_URL || '*';

app.use(
  cors({
    origin: CLIENT_URL === '*' ? '*' : CLIENT_URL.split(','),
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    credentials: true,
  })
);

// Middlewares
app.use(express.json());

/**
 * Root Route
 */
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Vedaz Chat Room Backend is running 🚀',
    version: '1.0.0',
    documentation: {
      health: '/api',
      messages: '/api/messages',
      users: '/api/users',
      markRead: '/api/messages/read',
    },
  });
});

/**
 * API Health Check
 */
app.get('/api', (req, res) => {
  res.json({
    success: true,
    message: 'API is working successfully.',
    endpoints: {
      getMessages: 'GET /api/messages',
      sendMessage: 'POST /api/messages',
      getUsers: 'GET /api/users',
      markRead: 'POST /api/messages/read',
    },
  });
});

// API Routes
app.use('/api', messageRoutes);
app.use('/api', userRoutes);

export default app;