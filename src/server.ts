import { createServer } from 'http';
import { Server } from 'socket.io';
import app from './app';
import { initSocket } from './socket/socket';

const PORT = process.env.PORT || 3000;
const CLIENT_URL = process.env.CLIENT_URL || '*';

async function start() {
  const server = createServer(app);

  // Attach Socket.io with correct CORS configuration
  const io = new Server(server, {
    cors: {
      origin: CLIENT_URL === '*' ? '*' : CLIENT_URL.split(','),
      methods: ['GET', 'POST'],
      credentials: true
    }
  });

  // Store io in express app instance for access in REST controllers
  app.set('io', io);

  // Initialize Socket Event Listeners
  initSocket(io);

  // Listen on specified PORT and host 0.0.0.0 for container ingress compatibility
  server.listen(Number(PORT), '0.0.0.0', () => {
    console.log(`Server is running on http://localhost:${PORT}`);
  });
}

start().catch((error) => {
  console.error('Critical failure during server startup:', error);
  process.exit(1);
});
