import fs from 'fs';
import path from 'path';
import { Message } from '../types';

const DB_DIR = path.join(process.cwd(), 'data');
const DB_FILE = path.join(DB_DIR, 'messages.json');

// Initialize database
export function initDb() {
  if (!fs.existsSync(DB_DIR)) {
    fs.mkdirSync(DB_DIR, { recursive: true });
  }
  if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(DB_FILE, JSON.stringify([], null, 2), 'utf-8');
  }
}

// Get all messages
export function getMessages(): Message[] {
  try {
    initDb();
    const data = fs.readFileSync(DB_FILE, 'utf-8');
    return JSON.parse(data) as Message[];
  } catch (error) {
    console.error('Error reading messages database:', error);
    return [];
  }
}

// Save a new message
export function addMessage(message: Message): Message[] {
  try {
    initDb();
    const messages = getMessages();
    messages.push(message);
    fs.writeFileSync(DB_FILE, JSON.stringify(messages, null, 2), 'utf-8');
    return messages;
  } catch (error) {
    console.error('Error saving message to database:', error);
    return getMessages();
  }
}

// Update read/delivered status of all messages for a recipient or sender
export function markAllAsRead(currentUsername: string): Message[] {
  try {
    initDb();
    const messages = getMessages();
    let changed = false;
    messages.forEach((msg) => {
      if (msg.username !== currentUsername && msg.status !== 'read') {
        msg.status = 'read';
        changed = true;
      }
    });
    if (changed) {
      fs.writeFileSync(DB_FILE, JSON.stringify(messages, null, 2), 'utf-8');
    }
    return messages;
  } catch (error) {
    console.error('Error marking messages as read:', error);
    return getMessages();
  }
}
