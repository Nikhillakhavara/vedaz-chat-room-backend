# 💬 Vedaz Chat Room - Backend

A Node.js + Express backend for the Vedaz Chat Room application. It provides REST APIs for chat operations and uses Socket.IO for real-time communication between connected users.

## 🚀 Live API

Backend URL

https://vedaz-chat-room-backend.onrender.com

Frontend URL

https://vedaz-chat-room-frontend.vercel.app

---

## 📌 Features

- ✅ REST API for chat messages
- ✅ Real-time messaging using Socket.IO
- ✅ Fetch chat history
- ✅ Store messages locally using JSON file
- ✅ Online user tracking
- ✅ Typing indicator
- ✅ Read message status
- ✅ CORS configuration for frontend
- ✅ Environment variable support
- ✅ Error handling for APIs

---

## 🛠 Tech Stack

- Node.js
- Express.js
- Socket.IO
- TypeScript
- CORS
- Dotenv

---

## 📂 Project Structure

```
backend/
│
├── src/
│   ├── controllers/
│   │   ├── messageController.ts
│   │   └── userController.ts
│   │
│   ├── routes/
│   │   ├── messageRoutes.ts
│   │   └── userRoutes.ts
│   │
│   ├── services/
│   │   ├── db.ts
│   │   └── userService.ts
│   │
│   ├── socket/
│   │   └── socket.ts
│   │
│   ├── types/
│   │   └── index.ts
│   │
│   ├── app.ts
│   └── server.ts
│
├── data/
│   └── messages.json
│
├── .env.example
├── package.json
├── tsconfig.json
└── README.md
```

---

## ⚙️ Installation

Clone the repository

```bash
git clone https://github.com/Nikhillakhavara/vedaz-chat-room-backend.git
```

Go to project directory

```bash
cd vedaz-chat-room-backend
```

Install dependencies

```bash
npm install
```

---

## 🔐 Environment Variables

Create a `.env` file in the project root.

```env
PORT=3000
CLIENT_URL=http://localhost:5173
```

For production

```env
CLIENT_URL=https://vedaz-chat-room-frontend.vercel.app
```

> **Note:** When deploying to Render, do not manually set the `PORT` value. Render automatically provides it through the environment.

---

## ▶️ Run Development Server

```bash
npm run dev
```

Server runs on

```
http://localhost:3000
```

---

## 📦 Build Project

```bash
npm run build
```

---

## ▶️ Start Production Server

```bash
npm start
```

---

## 🌐 Deployment

The backend is deployed on **Render**.

Live API

```
https://vedaz-chat-room-backend.onrender.com
```

---

# 📡 REST APIs

## Fetch Chat History

```
GET /api/messages
```

Response

```json
{
  "success": true,
  "messages": []
}
```

---

## Send Message

```
POST /api/messages
```

Request Body

```json
{
  "username": "Nikhil",
  "text": "Hello"
}
```

Response

```json
{
  "success": true,
  "message": {
    "id": "abc123",
    "username": "Nikhil",
    "text": "Hello",
    "timestamp": "2026-07-12T10:00:00Z",
    "status": "sent"
  }
}
```

---

## Get Online Users

```
GET /api/users
```

---

## Mark Messages as Read

```
POST /api/messages/read
```

Request

```json
{
  "username": "Nikhil"
}
```

---

# ⚡ Socket.IO Events

## Client → Server

### Join Chat

```
user:join
```

Payload

```json
{
  "username": "Nikhil"
}
```

---

### Send Message

```
message:send
```

Payload

```json
{
  "username": "Nikhil",
  "text": "Hello"
}
```

---

### Typing Status

```
typing:status
```

Payload

```json
{
  "username": "Nikhil",
  "isTyping": true
}
```

---

### Mark Messages Read

```
message:read_all
```

Payload

```json
{
  "username": "Nikhil"
}
```

---

## Server → Client

### Receive Message

```
message:received
```

---

### Typing Indicator

```
typing:update
```

---

### Online User List

```
user_list:update
```

---

### Read Status

```
messages:marked_read
```

---

## 🗂 Data Storage

Messages are stored in a local JSON file.

```
data/messages.json
```

This approach was chosen for simplicity and to satisfy the assignment requirements without introducing a database dependency.

---

## 🎯 Design Decisions

- Express.js for lightweight REST API development.
- Socket.IO for reliable real-time communication.
- TypeScript for improved type safety and maintainability.
- JSON file storage to keep the project simple.
- Modular architecture with separate controllers, routes, services, and socket logic.
- Environment variables for deployment flexibility.
- CORS configured to allow only the frontend origin.

---

## 📋 Assumptions

- Username-based login is dummy authentication.
- Messages persist only while the JSON data file is available.
- All connected users belong to a single shared chat room.
- Internet connectivity is required for Socket.IO communication.

---

## 🚀 Future Improvements

- MongoDB or PostgreSQL integration
- JWT authentication
- Private chats
- Group chats
- Image and file sharing
- Emoji support
- Push notifications
- Message search
- User profile management
- Docker support
- Automated testing

---

## 👨‍💻 Author

**Nikhil Lakhavara**

GitHub

https://github.com/Nikhillakhavara

---

## 📄 License

This project was developed as part of a Full Stack Developer technical assignment.