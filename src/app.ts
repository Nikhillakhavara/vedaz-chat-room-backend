import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import messageRoutes from './routes/messageRoutes';
import userRoutes from './routes/userRoutes';
import { initDb } from './services/db';

// Load environment variables
dotenv.config();

const app = express();

// Initialize DB files
initDb();

// 5. Configure CORS correctly
const CLIENT_URL = process.env.CLIENT_URL || '*';
app.use(cors({
  origin: CLIENT_URL === '*' ? '*' : CLIENT_URL.split(','),
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  credentials: true
}));

// Middlewares
app.use(express.json());

// API Routes
app.use('/api', messageRoutes);
app.use('/api', userRoutes);


export default app;
