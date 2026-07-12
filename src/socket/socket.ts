import { Server, Socket } from 'socket.io';
import { onlineUsers, getActiveUsersList } from '../services/userService';
import { addMessage, markAllAsRead } from '../services/db';
import { Message } from '../types';

export function initSocket(io: Server) {
  io.on('connection', (socket: Socket) => {
    console.log(`Socket connected: ${socket.id}`);

    // Handle user joining
    socket.on('user:join', (username: string) => {
      if (!username) return;
      const cleanUsername = username.trim();
      onlineUsers.set(socket.id, cleanUsername);
      
      console.log(`${cleanUsername} joined with socket ${socket.id}`);
      
      // Send current users list to everyone
      io.emit('user_list:update', getActiveUsersList());
      
      // Optionally broadcast system notification
      const systemMsg: Message = {
        id: `system-${Date.now()}`,
        username: 'System',
        text: `${cleanUsername} joined the chat`,
        timestamp: new Date().toISOString(),
        status: 'sent'
      };
      socket.broadcast.emit('message:received', systemMsg);
    });

    // Handle direct message sending via Socket
    socket.on('message:send', (data: { username: string; text: string }) => {
      const { username, text } = data;
      if (!username || !text || text.trim() === '') return;

      const newMessage: Message = {
        id: Math.random().toString(36).substring(2, 11),
        username: username.trim(),
        text: text.trim(),
        timestamp: new Date().toISOString(),
        status: 'sent'
      };

      addMessage(newMessage);

      // Broadcast to everyone (including the sender)
      io.emit('message:received', newMessage);
    });

    // Handle typing status updates
    socket.on('typing:status', (data: { username: string; isTyping: boolean }) => {
      socket.broadcast.emit('typing:update', data);
    });

    // Handle marking messages as read via Socket
    socket.on('message:read_all', (data: { username: string }) => {
      const { username } = data;
      if (!username) return;
      markAllAsRead(username);
      io.emit('messages:marked_read', { username });
    });

    // Handle disconnection
    socket.on('disconnect', () => {
      const username = onlineUsers.get(socket.id);
      if (username) {
        console.log(`${username} disconnected (socket: ${socket.id})`);
        onlineUsers.delete(socket.id);
        
        // Broadcast updated users list
        io.emit('user_list:update', getActiveUsersList());

        // Broadcast system leave message
        const systemMsg: Message = {
          id: `system-${Date.now()}`,
          username: 'System',
          text: `${username} left the chat`,
          timestamp: new Date().toISOString(),
          status: 'sent'
        };
        socket.broadcast.emit('message:received', systemMsg);
      }
    });
  });
}
