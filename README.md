# 🚀 AstraGPT

A modern AI-powered chat application built with **React, Node.js, Express, MongoDB, and Groq**.

AstraGPT provides a ChatGPT-style conversational interface where users can create multiple chat threads, continue previous conversations, delete conversations, and receive AI-generated responses with Markdown and code syntax highlighting.

## 🌐 Live Demo

### Frontend
👉 https://astragpt-1-iom4.onrender.com

### Backend API
👉 https://astragpt-usnu.onrender.com

### Health Check
👉 https://astragpt-usnu.onrender.com/api/health

---

## ✨ Features

- 💬 AI-powered conversational chat
- 🧵 Multiple conversation threads
- 💾 Persistent chat history using MongoDB
- 🤖 AI responses powered by Groq
- 🧠 Conversation history passed to the AI
- 📝 Markdown rendering
- 💻 Code syntax highlighting
- 🗑️ Delete conversations
- 🔄 Load previous conversations
- ⚡ React-based responsive frontend
- 🚀 REST API built with Express
- ❤️ Backend health-check endpoint
- ☁️ Deployable on Render

---

## 🛠️ Tech Stack

### Frontend

- React 19
- Vite
- React Markdown
- Rehype Highlight
- Highlight.js
- UUID
- React Spinners
- CSS

### Backend

- Node.js
- Express 5
- MongoDB
- Mongoose
- Groq API
- CORS
- dotenv

### Deployment

- Render
- MongoDB Atlas
- Groq API

---

## 📁 Project Structure

```text
AstraGPT/
│
├── Backend/
│   ├── models/
│   │   └── Thread.js
│   │
│   ├── routes/
│   │   └── chat.js
│   │
│   ├── utils/
│   │   └── openai.js
│   │
│   ├── package.json
│   ├── package-lock.json
│   └── server.js
│
├── Frontend/
│   ├── src/
│   │   ├── assets/
│   │   │   └── blacklogo.png
│   │   │
│   │   ├── App.jsx
│   │   ├── Chat.jsx
│   │   ├── Chat.css
│   │   ├── ChatWindow.jsx
│   │   ├── ChatWindow.css
│   │   ├── MyContext.jsx
│   │   ├── Sidebar.jsx
│   │   ├── Sidebar.css
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   ├── vite.config.js
│   └── eslint.config.js
│
└── README.md
```

---

# ⚙️ How It Works

AstraGPT follows a simple client-server architecture.

```text
┌──────────────────────┐
│      React App       │
│      Frontend        │
└──────────┬───────────┘
           │
           │ HTTP Requests
           ▼
┌──────────────────────┐
│   Express / Node.js  │
│       Backend        │
└──────────┬───────────┘
           │
      ┌────┴─────┐
      ▼          ▼
┌──────────┐  ┌────────────┐
│ MongoDB  │  │  Groq API  │
│ Database │  │     AI     │
└──────────┘  └────────────┘
```

### Chat flow

1. User enters a message in the React frontend.
2. Frontend sends the message and thread ID to the backend.
3. Express receives the request through `/api/chat`.
4. Backend retrieves the existing conversation from MongoDB.
5. Previous messages are sent as conversation history.
6. The backend sends the request to the Groq API.
7. Groq generates the AI response.
8. The user message and AI response are saved in MongoDB.
9. Backend returns the response to the frontend.
10. React displays the response with Markdown and code highlighting.

---

# 🔑 Environment Variables

The backend requires environment variables for MongoDB and Groq.

Create a `.env` file inside the `Backend` directory:

```env
MONGODB_URI=your_mongodb_connection_string
GROQ_API_KEY=your_groq_api_key
```

### Example

```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/astragpt
GROQ_API_KEY=your_groq_api_key
```

> ⚠️ Never commit your `.env` file or API keys to GitHub.

Make sure `.env` is included in `.gitignore`.

---

# 💻 Local Installation

## 1. Clone the repository

```bash
git clone https://github.com/ShouryaJain28/AstraGPT.git
```

Navigate into the project:

```bash
cd AstraGPT
```

---

# 🖥️ Backend Setup

Open a terminal and navigate to the backend:

```bash
cd Backend
```

Install dependencies:

```bash
npm install
```

Create your environment file:

```bash
touch .env
```

Add:

```env
MONGODB_URI=your_mongodb_connection_string
GROQ_API_KEY=your_groq_api_key
```

Start the backend:

```bash
node server.js
```

The backend runs on:

```text
http://localhost:8080
```

Health check:

```text
http://localhost:8080/api/health
```

---

# 🎨 Frontend Setup

Open another terminal:

```bash
cd Frontend
```

Install dependencies:

```bash
npm install
```

Start the Vite development server:

```bash
npm run dev
```

The frontend will normally be available at:

```text
http://localhost:5173
```

---

# 📡 API Endpoints

The backend exposes the following API endpoints.

## Health Check

```http
GET /api/health
```

Returns the backend and database status.

Example response:

```json
{
  "status": "ok",
  "database": "connected"
}
```

---

## Get All Threads

```http
GET /api/thread
```

Returns all saved conversations ordered by most recently updated.

---

## Get a Conversation

```http
GET /api/thread/:threadId
```

Returns the messages belonging to a specific thread.

Example:

```http
GET /api/thread/your-thread-id
```

---

## Send a Message

```http
POST /api/chat
```

Request body:

```json
{
  "threadId": "unique-thread-id",
  "message": "Hello AstraGPT!"
}
```

Example response:

```json
{
  "reply": "Hello! How can I help you today?"
}
```

---

## Delete a Conversation

```http
DELETE /api/thread/:threadId
```

Deletes the specified conversation from MongoDB.

Example:

```http
DELETE /api/thread/your-thread-id
```

---

# 🗄️ Database

AstraGPT uses **MongoDB** to store conversations.

Each thread contains:

- Thread ID
- Conversation title
- Messages
- Message roles
- Message content
- Creation timestamp
- Last updated timestamp

The basic structure is:

```text
Thread
│
├── threadId
├── title
├── messages[]
│   ├── role
│   ├── content
│   └── timestamp
│
├── createdAt
└── updatedAt
```

Messages can have two roles:

```text
user
assistant
```

---

# 🤖 AI Integration

AstraGPT uses the **Groq API** with the following model:

```text
openai/gpt-oss-20b
```

The backend communicates with Groq through its OpenAI-compatible Chat Completions API.

A limited portion of previous conversation history is included when generating a response, allowing AstraGPT to maintain conversational context.

---

# 📝 Markdown & Code Highlighting

AI responses are rendered using:

- `react-markdown`
- `rehype-highlight`
- `highlight.js`

This allows AstraGPT to display formatted Markdown and highlighted code snippets.

For example:

```javascript
function hello() {
  console.log("Hello from AstraGPT!");
}
```

---

# 🧵 Conversation Threads

Every new conversation receives a unique thread ID generated on the frontend.

A thread can contain multiple user and assistant messages.

The sidebar allows users to:

- Start a new chat
- View previous conversations
- Open an existing conversation
- Delete conversations

Conversation data is persisted in MongoDB, so chats can be retrieved later.

---

# 🚀 Deployment

AstraGPT can be deployed using services such as Render.

The project uses two separately deployed applications:

```text
Frontend
   ↓
Render Static Site

Backend
   ↓
Render Web Service
   ↓
MongoDB + Groq
```

### Current Deployment

Frontend:

```text
https://astragpt-1-iom4.onrender.com
```

Backend:

```text
https://astragpt-usnu.onrender.com
```

Backend health endpoint:

```text
https://astragpt-usnu.onrender.com/api/health
```

---

# ☁️ Render Deployment

## Backend

Create a new **Web Service** on Render.

Use the backend directory:

```text
Backend
```

Install command:

```bash
npm install
```

Start command:

```bash
node server.js
```

Add the following environment variables in Render:

```text
MONGODB_URI
GROQ_API_KEY
```

---

## Frontend

Create a **Static Site** on Render.

Use:

```text
Frontend
```

Build command:

```bash
npm install && npm run build
```

Publish directory:

```text
Frontend/dist
```

---

# 🔐 Security

Never expose the following values publicly:

```text
GROQ_API_KEY
MONGODB_URI
```

Do not commit:

```text
.env
```

to GitHub.

Use environment variables in development and deployment environments.

---

# 🧪 Development Commands

### Frontend

Install dependencies:

```bash
npm install
```

Run development server:

```bash
npm run dev
```

Build production version:

```bash
npm run build
```

Run ESLint:

```bash
npm run lint
```

Preview production build:

```bash
npm run preview
```

### Backend

Install dependencies:

```bash
npm install
```

Start server:

```bash
node server.js
```

---

# 📌 Future Improvements

Some possible improvements for future versions include:

- 🔐 User authentication
- 👤 User accounts
- 🎨 Dark/light theme
- 📱 Improved mobile responsiveness
- 📎 File and image uploads
- 🎙️ Voice input
- 🔊 AI voice responses
- ⚙️ Model selection
- ✏️ Rename conversations
- 🔍 Search conversations
- 📤 Export conversations
- 🧠 More advanced conversation memory
- ⚡ Streaming AI responses
- 🛡️ Improved API security and rate limiting

---

# 🤝 Contributing

Contributions are welcome!

### 1. Fork the repository

```bash
git fork https://github.com/ShouryaJain28/AstraGPT.git
```

### 2. Create a branch

```bash
git checkout -b feature/your-feature
```

### 3. Make your changes

### 4. Commit your changes

```bash
git commit -m "Add your feature"
```

### 5. Push your branch

```bash
git push origin feature/your-feature
```

### 6. Open a Pull Request

---

# 📄 License

This project is currently available for personal and educational use.

If you plan to distribute or commercially use AstraGPT, consider adding an explicit open-source license such as MIT.

---

# 👨‍💻 Author

**Shourya Jain**

GitHub:

https://github.com/ShouryaJain28

---

## ⭐ Support

If you find AstraGPT useful, consider giving the repository a ⭐ on GitHub!

---

<p align="center">
  Built with ❤️ using React, Node.js, MongoDB & Groq
</p>
