# AI-Powered Learning Assistant (MERN + Google Gemini AI)

A full-stack **MERN** (MongoDB, Express, React, Node.js) application styled with **Tailwind CSS v4.1** and powered by **Google Gemini AI** (`@google/genai`). It transforms uploaded PDF documents into interactive study spaces featuring context-aware AI chat, summaries, concept explanations, auto-generated flashcards, and multiple-choice quizzes.

## ✨ Features

- **PDF Document Management:** Upload, parse, and chunk PDF documents for structured study sessions using Multer.
- **Context-Aware AI Chat:** Ask questions directly about your uploaded documents with Google Gemini AI (`@google/genai`).
- **Summaries & Explanations:** Generate concise document summaries and clear explanations for complex concepts.
- **Auto-Generated Flashcards:** Create and review interactive flashcards derived from your study material.
- **Multiple-Choice Quizzes:** Test your knowledge with AI-generated quizzes and track your learning progress.
- **Secure Authentication:** User registration, login, and protected API routes powered by JWT authentication.

## 🛠️ Tech Stack

- **Frontend:** React, Tailwind CSS v4.1, Axios
- **Backend:** Node.js, Express.js, MongoDB, Mongoose, Multer
- **AI Integration:** Google Gemini AI (`@google/genai`)
- **Authentication:** JSON Web Tokens (JWT)

## 📁 Project Structure

```text
AI_Learning_Assistant_App/
├── backend/
│   ├── config/          # MongoDB & Multer configuration
│   ├── controllers/     # Auth, Document, Flashcard, Quiz, AI, Progress controllers
│   ├── middleware/      # JWT protect & error handler
│   ├── models/          # User, Document, Flashcard, Quiz, ChatHistory schemas
│   ├── routes/          # Express API routes
│   ├── utils/           # Gemini service, PDF parser, Text chunker
│   ├── .env.example
│   └── server.js
├── frontend/
│   └── ai-learning-assistant/
│       └── src/
│           ├── components/  # AI, Auth, Chat, Common, Documents, Flashcards, Layout, Quizzes
│           ├── context/     # AuthContext
│           ├── pages/       # Auth, Dashboard, Documents, Flashcards, Quizzes, Profile, 404
│           ├── services/    # API service modules
│           └── utils/       # axiosInstance & apiPaths
├── dev.mjs
├── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v18+ recommended)
- **MongoDB** (local instance or MongoDB Atlas URI)
- **Google Gemini API Key**

### 1. Clone the Repository

```bash
git clone [https://github.com/13163aditya/AI_Learning_Assistant_App.git](https://github.com/13163aditya/AI_Learning_Assistant_App.git)
cd AI_Learning_Assistant_App
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `backend/.env` file based on `backend/.env.example`:

```env
PORT=8000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
GEMINI_API_KEY=your_gemini_api_key
```

Start the backend development server:

```bash
npm run dev
```

### 3. Frontend Setup

Open a new terminal window and run:

```bash
cd frontend/ai-learning-assistant
npm install
npm run dev
```

The frontend will run at `http://localhost:5173` and connect to the backend at `http://localhost:8000`.

### 4. Quick Start (Root Script)

Since the root directory includes `dev.mjs` and `package.json`, after installing dependencies in both `backend` and `frontend/ai-learning-assistant`, you can also inspect your root `package.json` scripts to run them concurrently if configured.

## 🔒 Security Note

Never commit your `.env` files or API keys to GitHub. Ensure `.env` and `node_modules/` are listed in your `.gitignore`.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
