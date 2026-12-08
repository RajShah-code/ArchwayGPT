# 🚀 ArchwayGPT

> **An Intelligent AI-Powered Chat Application Built with React & Express**

<div align="center">

![Node.js](https://img.shields.io/badge/Node.js-v18+-green.svg?style=flat-square)
![React](https://img.shields.io/badge/React-v19.2.6-blue.svg?style=flat-square)
![Express](https://img.shields.io/badge/Express-v5.2.1-lightgrey.svg?style=flat-square)
![MongoDB](https://img.shields.io/badge/MongoDB-v7.2.0-green.svg?style=flat-square)
![JWT](https://img.shields.io/badge/Auth-JWT-orange.svg?style=flat-square)
![Vite](https://img.shields.io/badge/Build-Vite-646CFF.svg?style=flat-square)
![Tailwind CSS](https://img.shields.io/badge/CSS-Tailwind-38B2AC.svg?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)
![Status](https://img.shields.io/badge/Status-Production%20Ready-success.svg?style=flat-square)

**ArchwayGPT** is a full-stack, production-ready AI chat application that provides intelligent assistant capabilities with real-time chat, thread management, secure authentication, and a modern, responsive user interface.

[🌐 Live Demo](#deployment-guide) • [📚 Documentation](#documentation) • [🤝 Contributing](#contributing-guide)

</div>

---

## 📋 Table of Contents

- [Project Overview](#-project-overview)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Folder Structure](#-folder-structure)
- [Application Architecture](#-application-architecture)
- [Installation & Setup](#-installation--setup)
- [Environment Variables](#-environment-variables)
- [Frontend Documentation](#-frontend-documentation)
- [Backend Documentation](#-backend-documentation)
- [API Documentation](#-api-documentation)
- [Authentication Flow](#-authentication-flow)
- [Available Scripts](#-available-scripts)
- [Security Practices](#-security-practices)
- [Deployment Guide](#-deployment-guide)
- [Future Improvements](#-future-improvements)
- [Contributing Guide](#-contributing-guide)
- [License](#-license)
- [Author](#-author)

---

## 📖 Project Overview

**ArchwayGPT** is a comprehensive AI-powered chat application that combines cutting-edge frontend technologies with a robust backend infrastructure. The application leverages the Hugging Face Inference API to provide intelligent AI responses through an open chat model (Llama 3.1 8B Instruct by default, configurable with `HF_MODEL`).

The platform enables users to:
- Create and manage multiple chat threads
- Have real-time conversations with an AI assistant
- Securely authenticate and maintain user sessions
- Access their chat history across sessions
- Experience a modern, interactive UI with smooth animations

**Use Cases:**
- Content creation assistance
- Code debugging and programming help
- Brainstorming and ideation
- General knowledge queries
- Writing and editing support

---

## ✨ Features

### 🔐 **Authentication & Authorization**
- ✅ JWT-based stateless authentication
- ✅ Secure password hashing with bcryptjs (10 rounds)
- ✅ User registration and login
- ✅ Protected routes and API endpoints
- ✅ Automatic token refresh on session initialization
- ✅ Session persistence with localStorage

### 💬 **Chat Management**
- ✅ Create unlimited chat threads
- ✅ Real-time AI responses
- ✅ Thread-based conversation history
- ✅ Delete threads with one click
- ✅ View all previous conversations
- ✅ Organize chats by date (Today/Previous)

### 🧠 **AI Integration**
- ✅ Hugging Face API integration
- ✅ Responses from any Hugging Face router chat model (default: Llama 3.1 8B Instruct)
- ✅ Context-aware AI responses
- ✅ Error handling and graceful fallbacks

### 🎨 **User Interface**
- ✅ Modern, responsive design with Tailwind CSS
- ✅ Dark mode with indigo/purple theme
- ✅ Smooth animations using Framer Motion
- ✅ Mobile-first responsive layout
- ✅ Toast notifications for user feedback
- ✅ Loading states and visual feedback
- ✅ Markdown rendering for AI responses

### 📱 **Responsive & Accessible**
- ✅ Mobile-optimized layout
- ✅ Tablet and desktop support
- ✅ Touch-friendly interface
- ✅ Keyboard navigation support
- ✅ Semantic HTML structure

---

## 🛠️ Tech Stack

### **Frontend Stack**

| Technology | Version | Purpose |
|-----------|---------|---------|
| **React** | 19.2.6 | UI framework |
| **Vite** | 8.0.12 | Build tool & dev server |
| **React Router** | 7.15.0 | Client-side routing |
| **Tailwind CSS** | 4.3.0 | Utility-first CSS framework |
| **Framer Motion** | 12.38.0 | Animation library |
| **Zustand** | 5.0.13 | State management |
| **Axios** | 1.16.1 | HTTP client |
| **React Markdown** | 10.1.0 | Markdown rendering |
| **React Hot Toast** | 2.6.0 | Notification system |
| **Lucide React** | 1.14.0 | Icon library |

### **Backend Stack**

| Technology | Version | Purpose |
|-----------|---------|---------|
| **Express.js** | 5.2.1 | Web framework |
| **Node.js** | 18+ | Runtime environment |
| **MongoDB** | 7.2.0 | NoSQL database |
| **Mongoose** | 9.6.2 | MongoDB ODM |
| **JWT** | 9.0.2 | Token authentication |
| **Passport.js** | 0.7.0 | Authentication middleware |
| **bcryptjs** | 2.4.3 | Password hashing |
| **CORS** | 2.8.6 | Cross-origin support |
| **dotenv** | 17.4.2 | Environment management |
| **Hugging Face API** | Latest | AI inference |

### **Development Tools**

| Technology | Version | Purpose |
|-----------|---------|---------|
| **Nodemon** | 3.1.14 | Auto-reload dev server |
| **ESLint** | 10.3.0 | Code linting |
| **Vite React Plugin** | 6.0.1 | React + Vite integration |

---

## 📁 Folder Structure

```
ArchwayGPT/
├── Frontend/                          # React frontend application
│   ├── src/
│   │   ├── pages/                    # Page components
│   │   │   ├── LandingPage.jsx       # Landing/home page
│   │   │   ├── LoginPage.jsx         # User login page
│   │   │   ├── SignupPage.jsx        # User registration page
│   │   │   └── ChatPage.jsx          # Main chat interface
│   │   │
│   │   ├── components/               # Reusable components
│   │   │   └── (component files)
│   │   │
│   │   ├── routes/
│   │   │   └── ProtectedRoute.jsx    # Route guard for authenticated pages
│   │   │
│   │   ├── context/                  # Zustand stores
│   │   │   ├── authStore.js          # Authentication state management
│   │   │   └── chatStore.js          # Chat state management
│   │   │
│   │   ├── api/
│   │   │   └── axios.js              # Axios instance with interceptors
│   │   │
│   │   ├── App.jsx                   # Main app component
│   │   ├── main.jsx                  # App entry point
│   │   └── index.css                 # Global styles
│   │
│   ├── package.json                  # Frontend dependencies
│   ├── vite.config.js                # Vite configuration
│   ├── eslint.config.js              # ESLint configuration
│   └── index.html                    # HTML template
│
├── Backend/                           # Express backend application
│   ├── Models/                       # Mongoose schemas
│   │   ├── user.js                   # User model with password hashing
│   │   └── thread.js                 # Thread model with messages
│   │
│   ├── Routes/                       # API routes
│   │   ├── user.js                   # Authentication routes
│   │   └── chat.js                   # Chat & thread routes
│   │
│   ├── Utils/
│   │   ├── auth.js                   # JWT generation & Passport strategies
│   │   ├── authMiddleware.js         # JWT authentication middleware
│   │   └── AI.js                     # Hugging Face API integration
│   │
│   ├── server.js                     # Express app initialization
│   ├── package.json                  # Backend dependencies
│   └── .env                          # Environment variables (not in git)
│
├── LICENSE                           # MIT License
├── .gitignore                        # Git ignore rules
└── README.md                         # This file
```

---

## 🏗️ Application Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        CLIENT (FRONTEND)                        │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │                    React Components                      │  │
│  │  ┌───────────┐ ┌─────────┐ ┌─────────┐ ┌──────────────┐  │  │
│  │  │  Landing  │ │  Login  │ │ Signup  │ │  ChatPage    │  │  │
│  │  │   Page    │ │  Page   │ │  Page   │ │  (Protected) │  │  │
│  │  └───────────┘ └─────────┘ └─────────┘ └──────────────┘  │  │
│  └──────────────────────────────────────────────────────────┘  │
│                             ↓                                     │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │           State Management (Zustand)                     │  │
│  │  ┌──────────────────┐ ┌──────────────────────────────┐  m│  │
│  │  │  authStore       │ │  chatStore                   │   │  │
│  │  │ - user           │ │ - threads                    │   │  │
│  │  │ - token          │ │ - messages                   │   │  │
│  │  │ - isAuthenticated│ │ - activeThreadId             │   │  │
│  │  └──────────────────┘ │ - isGenerating               │   │  │
│  │                       └──────────────────────────────┘   │  │
│  └──────────────────────────────────────────────────────────┘  │
│                             ↓                                     │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │       Axios HTTP Client with JWT Interceptor             │  │
│  │     (Automatic token injection & error handling)         │  │
│  └──────────────────────────────────────────────────────────┘  │
│                             ↓                                     │
└────────────────────────────────────────────────────────────────┘
                               ↓↓↓ HTTP/REST API ↓↓↓
┌────────────────────────────────────────────────────────────────┐
│                    SERVER (BACKEND)                            │
├─────────────────────────────────────────────────────────────── ┤
│                                                                   │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │           Express.js Application                         │  │
│  │  ┌────────────────────────────────────────────────────┐  │  │
│  │  │    Routes & Controllers                            │  │  │
│  │  │                                                    │  │  │
│  │  │  POST   /auth/register  → User Registration        │  │  │
│  │  │  POST   /auth/login     → User Login               │  │  │
│  │  │  GET    /auth/profile   → Get User Profile         │  │  │
│  │  │  POST   /api/chat       → Send Message             │  │  │
│  │  │  GET    /api/thread     → Get All Threads          │  │  │
│  │  │  GET    /api/thread/:id → Get Thread Messages      │  │  │
│  │  │  DELETE /api/thread/:id → Delete Thread            │  │  │
│  │  └────────────────────────────────────────────────────┘  │  │
│  │                                                          │  │
│  │  ┌────────────────────────────────────────────────────┐  │  │
│  │  │    Middleware                                      │  │  │
│  │  │ - passport.initialize()                            │  │  │
│  │  │ - authenticateJWT (Passport JWT Strategy)          │  │  │
│  │  │ - CORS                                             │  │  │
│  │  │ - JSON body parser                                 │  │  │
│  │  └────────────────────────────────────────────────────┘  │  │
│  │                                                          │  │
│  │  ┌────────────────────────────────────────────────────┐  │  │
│  │  │    Utilities                                       │  │  │
│  │  │ - JWT Token Generation & Validation                │  │  │
│  │  │ - Password Hashing (bcryptjs)                      │  │  │
│  │  │ - Hugging Face AI Integration                      │  │  │
│  │  └────────────────────────────────────────────────────┘  │  │
│  └──────────────────────────────────────────────────────────┘  │
│                             ↓                                     │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │        Mongoose ODM & Models                             │  │
│  │  ┌──────────────────┐ ┌──────────────────────────────┐   │  │
│  │  │  User Model      │ │  Thread Model                │   │  │
│  │  │ - username       │ │ - threadId                   │   │  │
│  │  │ - email          │ │ - title                      │   │  │
│  │  │ - passwordHash   │ │ - messages []                │   │  │
│  │  │ - createdAt      │ │ - createdAt                  │   │  │
│  │  │ - updatedAt      │ │ - updatedAt                  │   │  │
│  │  └──────────────────┘ └──────────────────────────────┘   │  │
│  └──────────────────────────────────────────────────────────┘  │
│                             ↓                                     │
└────────────────────────────────────────────────────────────────┘
                               ↓↓↓ Driver ↓↓↓
┌────────────────────────────────────────────────────────────────┐
│              External Services & Databases                     │
├────────────────────────────────────────────────────────────────┤
│                                                                   │
│  ┌──────────────────────┐        ┌──────────────────────────┐  │
│  │  MongoDB Atlas       │        │  Hugging Face API        │  │
│  │  (Cloud Database)    │        │  (AI Inference)          │  │
│  │                      │        │                          │  │
│  │ Users Collection     │        │ Llama 3.1 8B (HF_MODEL)  │  │
│  │ Threads Collection   │        │ Chat Completions         │  │
│  └──────────────────────┘        └──────────────────────────┘  │
│                                                                   │
└────────────────────────────────────────────────────────────────┘
```

### **Request/Response Flow Example: Sending a Message**

```
1. User types message in ChatPage.jsx
   ↓
2. handleSubmit() sends POST to /api/chat
   ├─ Payload: { threadId, message }
   ├─ Axios interceptor adds JWT token
   ↓
3. Backend Route Handler (chat.js)
   ├─ Validates JWT token via authMiddleware
   ├─ Finds/Creates Thread in MongoDB
   ├─ Adds user message to thread
   ↓
4. AI Integration (Utils/AI.js)
   ├─ Calls Hugging Face API
   ├─ Sends recent thread history to the chat model
   ├─ Receives AI response
   ↓
5. Backend Response Handler
   ├─ Adds AI response to thread
   ├─ Saves thread to MongoDB
   ├─ Returns { threadId, reply }
   ↓
6. Frontend (ChatPage.jsx)
   ├─ Receives response
   ├─ Updates chatStore with new messages
   ├─ Re-renders chat UI
   ├─ Scrolls to new message
```

---

## 🚀 Installation & Setup

### **Prerequisites**

Before you begin, ensure you have the following installed:

- **Node.js** 18.x or higher ([Download](https://nodejs.org/))
- **npm** 9.x or higher (comes with Node.js)
- **Git** ([Download](https://git-scm.com/))
- **MongoDB Atlas Account** ([Sign up](https://www.mongodb.com/cloud/atlas))
- **Hugging Face API Token** ([Get token](https://huggingface.co/settings/tokens))

### **Step 1: Clone the Repository**

```bash
git clone https://github.com/RajShah-code/ArchwayGPT.git
cd ArchwayGPT
```

### **Step 2: Backend Setup**

#### Navigate to Backend Directory
```bash
cd Backend
```

#### Install Dependencies
```bash
npm install
```

#### Create `.env` File
```bash
# Create .env file in Backend directory
touch .env
```

#### Configure Environment Variables
```env
# MongoDB Configuration
MONGODB_URI=your_mongodb_connection_string
MONGODB_USERNAME=your_db_user
MONGODB_PASSWORD=your_db_password

# JWT Configuration
JWT_SECRET=your_jwt_secret

# Hugging Face API
HF_TOKEN=your_huggingface_token
HF_MODEL=meta-llama/Llama-3.1-8B-Instruct

# Server Port
PORT=8080
```

#### Start Backend Server
```bash
npm start
# or for development with auto-reload
npx nodemon server.js
```

Backend should be running on `http://localhost:8080`

### **Step 3: Frontend Setup**

#### Navigate to Frontend Directory
```bash
cd ../Frontend
```

#### Install Dependencies
```bash
npm install
```

#### Create `.env` File (Optional)
```bash
touch .env.local
```

#### Configure Environment Variables (Optional)
```env
# API Base URL (defaults to http://localhost:8080)
VITE_API_URL=http://localhost:8080
```

#### Start Frontend Development Server
```bash
npm run dev
```

Frontend will be available at `http://localhost:5173`

### **Step 4: Access the Application**

Open your browser and navigate to:
```
http://localhost:5173
```

---

## 🔧 Environment Variables

### **Backend Environment Variables** (`.env`)

| Variable | Type | Required | Description |
|----------|------|----------|-------------|
| `MONGODB_URI` | String | ✅ Yes | MongoDB connection string (Atlas cluster) |
| `MONGODB_USERNAME` | String | ✅ Yes | MongoDB username for authentication |
| `MONGODB_PASSWORD` | String | ✅ Yes | MongoDB password for authentication |
| `JWT_SECRET` | String | ✅ Yes | Secret key for JWT token signing (min 32 chars recommended) |
| `HF_TOKEN` | String | ✅ Yes | Hugging Face API token for AI inference |
| `HF_MODEL` | String | ❌ No | Chat model on the Hugging Face router (defaults to `meta-llama/Llama-3.1-8B-Instruct`) |
| `PORT` | Number | ❌ No | Server port (defaults to 8080) |

#### **Example `.env` File:**
```env
MONGODB_URI=your_mongodb_connection_string
MONGODB_USERNAME=your_db_user
MONGODB_PASSWORD=your_db_password
JWT_SECRET=your_jwt_secret
HF_TOKEN=your_huggingface_token
HF_MODEL=meta-llama/Llama-3.1-8B-Instruct
PORT=8080
```

### **Frontend Environment Variables** (`.env.local`)

| Variable | Type | Required | Description |
|----------|------|----------|-------------|
| `VITE_API_URL` | String | ❌ No | Backend API URL (defaults to http://localhost:8080) |

#### **Example `.env.local` File:**
```env
VITE_API_URL=http://localhost:8080
# or for production
# VITE_API_URL=https://api.yourdomain.com
```

### **⚠️ Security Notes:**

1. **Never commit `.env` files** to version control
2. Use strong, random JWT_SECRET (at least 32 characters)
3. Rotate API keys regularly
4. Use separate credentials for development, staging, and production
5. Store credentials in CI/CD secrets, not in code

---

## 📱 Frontend Documentation

### **Project Structure**

```
Frontend/
├── src/
│   ├── pages/           # Page components
│   ├── components/      # Reusable UI components
│   ├── routes/          # Route guards
│   ├── context/         # Zustand state stores
│   ├── api/             # HTTP client configuration
│   ├── App.jsx          # Root component
│   └── main.jsx         # Application entry
├── vite.config.js       # Vite bundler config
├── eslint.config.js     # Code linting rules
└── package.json         # Dependencies
```

### **Pages**

#### **1. Landing Page** (`LandingPage.jsx`)
- **Purpose**: Welcome page with product information
- **Route**: `/`
- **Auth Required**: No
- **Features**:
  - Hero section with call-to-action
  - Feature highlights
  - Login/Signup navigation
  - Animated background and typography

#### **2. Login Page** (`LoginPage.jsx`)
- **Purpose**: User authentication
- **Route**: `/login`
- **Auth Required**: No (redirects to `/chat` if already logged in)
- **Features**:
  - Form validation
  - Remember me option
  - Password visibility toggle
  - Error handling with toast notifications
  - Link to signup page

#### **3. Signup Page** (`SignupPage.jsx`)
- **Purpose**: User registration
- **Route**: `/signup`
- **Auth Required**: No
- **Features**:
  - Registration form with validation
  - Password confirmation
  - Duplicate username/email prevention (backend)
  - Error handling
  - Redirect to login on success

#### **4. Chat Page** (`ChatPage.jsx`)
- **Purpose**: Main chat interface (AI conversations)
- **Route**: `/chat`
- **Auth Required**: ✅ Yes (Protected Route)
- **Features**:
  - Responsive sidebar with chat history
  - Real-time message display
  - AI response streaming indicator
  - Thread management (create, view, delete)
  - User profile and logout
  - Message copy to clipboard
  - Markdown rendering for AI responses
  - Input area with auto-expand textarea
  - Mobile-responsive UI

### **State Management (Zustand)**

#### **Auth Store** (`authStore.js`)
```javascript
// State
{
  user: { id, username, email },
  isAuthenticated: boolean,
  token: string
}

// Actions
login(userData, token)        // Set user and token
logout()                      // Clear auth state
checkAuth()                   // Verify token on app load
```

#### **Chat Store** (`chatStore.js`)
```javascript
// State
{
  threads: [{ id, title, date }],
  activeThreadId: string | null,
  messages: [{ id, role, content, timestamp }],
  isGenerating: boolean
}

// Actions
setThreads(threads)           // Update threads list
setActiveThread(id)           // Switch active thread
setMessages(messages)         // Set thread messages
addMessage(message)           // Add message to current thread
setIsGenerating(status)       // Update AI response state
addThread(thread)             // Create new thread
```

### **Components**

#### **ProtectedRoute** (`ProtectedRoute.jsx`)
- Route guard component
- Redirects unauthenticated users to login
- Wraps protected pages

#### **Key Dependencies**

| Package | Purpose |
|---------|---------|
| `react-router-dom` | Client-side routing |
| `zustand` | State management |
| `axios` | HTTP requests |
| `framer-motion` | Animations |
| `react-markdown` | Render markdown |
| `react-hot-toast` | Toast notifications |
| `tailwindcss` | Styling |

### **Styling**

- **Framework**: Tailwind CSS 4.3.0
- **Color Scheme**: Dark mode with indigo/purple accents
- **Responsive**: Mobile-first approach
- **Animations**: Framer Motion for smooth transitions

### **Key UI/UX Features**

1. **Dark Theme**: Professional dark interface
2. **Loading States**: Visual feedback during API calls
3. **Toast Notifications**: User feedback for actions
4. **Responsive Design**: Works on mobile, tablet, desktop
5. **Accessibility**: Semantic HTML, keyboard navigation
6. **Markdown Support**: Render formatted AI responses

---

## 🔌 Backend Documentation

### **Project Structure**

```
Backend/
├── Models/
│   ├── user.js          # User schema & methods
│   └── thread.js        # Thread/message schema
├── Routes/
│   ├── user.js          # Auth endpoints
│   └── chat.js          # Chat endpoints
├── Utils/
│   ├── auth.js          # JWT & Passport setup
│   ├── authMiddleware.js # JWT verification
│   └── AI.js            # Hugging Face integration
├── server.js            # Express app
└── package.json         # Dependencies
```

### **Database Models**

#### **User Model** (`Models/user.js`)
```javascript
{
  _id: ObjectId,
  username: String (unique, required),
  email: String (unique, required),
  passwordHash: String (required),
  createdAt: Date (default: now),
  updatedAt: Date (default: now)
}

// Instance Methods
comparePassword(password)     // Verify password against hash
User.hashPassword(password)   // Static method to hash password
```

#### **Thread Model** (`Models/thread.js`)
```javascript
{
  _id: ObjectId,
  threadId: String (unique, required),
  title: String (required),
  messages: [
    {
      role: 'user' | 'assistant',
      content: String (required),
      timestamp: Date (default: now)
    }
  ],
  createdAt: Date (default: now),
  updatedAt: Date (default: now)
}
```

### **Authentication**

#### **Strategies**

**1. Local Strategy** (for login)
```javascript
// Validates username and password
// Returns user if credentials valid
```

**2. JWT Strategy** (for protected routes)
```javascript
// Validates JWT token from Authorization header
// Returns user from token payload
```

#### **Token Flow**

```
Registration/Login
  ↓
generateToken(userId)
  ↓
JWT { id, iat, exp }
  ↓
Client stores token in localStorage
  ↓
All requests include "Authorization: Bearer <token>"
  ↓
Backend validates token with authMiddleware
  ↓
JWT Strategy verifies signature and expiration
  ↓
Request proceeds with req.user populated
```

### **Middleware**

#### **authenticateJWT**
- Location: `Utils/authMiddleware.js`
- Purpose: Verify JWT token on protected routes
- Usage: `router.get('/profile', authenticateJWT, controller)`

#### **CORS**
- Enabled for cross-origin requests
- Allows frontend on different port to access backend

#### **JSON Parser**
- Parses incoming JSON request bodies

---

## 📡 API Documentation

### **Base URL**
```
Development: http://localhost:8080
Production: https://api.yourdomain.com
```

### **Authentication**

All protected endpoints require JWT token in header:
```bash
Authorization: Bearer <your_jwt_token>
```

### **Authentication Endpoints**

#### **1. Register User**
```http
POST /auth/register
Content-Type: application/json

{
  "username": "johndoe",
  "email": "john@example.com",
  "password": "SecurePassword123!",
  "passwordConfirm": "SecurePassword123!"
}
```

**Response (201 Created):**
```json
{
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "username": "johndoe",
    "email": "john@example.com"
  }
}
```

**Error Responses:**
```json
// 400 Bad Request - Missing fields
{ "error": "missing required fields" }

// 409 Conflict - Username/email exists
{ "error": "username or email already exists" }

// 500 Internal Server Error
{ "error": "Registration failed" }
```

---

#### **2. Login User**
```http
POST /auth/login
Content-Type: application/json

{
  "username": "johndoe",
  "password": "SecurePassword123!"
}
```

**Response (200 OK):**
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "username": "johndoe",
    "email": "john@example.com"
  }
}
```

**Error Responses:**
```json
// 400 Bad Request - Missing fields
{ "error": "missing required fields" }

// 401 Unauthorized - Invalid credentials
{ "error": "Invalid credentials" }

// 500 Internal Server Error
{ "error": "Login failed" }
```

---

#### **3. Get User Profile**
```http
GET /auth/profile
Authorization: Bearer <token>
```

**Response (200 OK):**
```json
{
  "id": "507f1f77bcf86cd799439011",
  "username": "johndoe",
  "email": "john@example.com",
  "createdAt": "2026-05-16T10:12:43.422Z"
}
```

**Error Responses:**
```json
// 401 Unauthorized - Invalid/missing token
{ "error": "Unauthorized" }

// 404 Not Found
{ "error": "User not found" }
```

---

### **Chat Endpoints**

#### **1. Get All Threads**
```http
GET /api/thread
Authorization: Bearer <token>
```

**Response (200 OK):**
```json
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "threadId": "thread-1715857200000",
    "title": "Explain React hooks",
    "messages": [...],
    "createdAt": "2026-05-16T10:12:43.422Z",
    "updatedAt": "2026-05-16T11:30:00.000Z"
  }
]
```

---

#### **2. Get Thread Messages**
```http
GET /api/thread/:threadId
Authorization: Bearer <token>
```

**Response (200 OK):**
```json
[
  {
    "role": "user",
    "content": "What is React?",
    "timestamp": "2026-05-16T10:12:43.422Z"
  },
  {
    "role": "assistant",
    "content": "React is a JavaScript library for building user interfaces...",
    "timestamp": "2026-05-16T10:12:50.123Z"
  }
]
```

**Error Responses:**
```json
// 404 Not Found - Thread doesn't exist
{ "error": "Thread not found" }
```

---

#### **3. Send Message**
```http
POST /api/chat
Authorization: Bearer <token>
Content-Type: application/json

{
  "threadId": "thread-1715857200000",  // optional, creates new thread if not provided
  "message": "Explain the time complexity concept?"
}
```

**Response (200 OK):**
```json
{
  "threadId": "thread-1715857200000",
  "reply": "Time complexity is a way to analyze how the runtime of an algorithm grows as the input size increases..."
}
```

**Error Responses:**
```json
// 400 Bad Request - Missing message field
{ "error": "missing required field: message" }

// 500 Internal Server Error
{ "error": "something went wrong" }
```

---

#### **4. Delete Thread**
```http
DELETE /api/thread/:threadId
Authorization: Bearer <token>
```

**Response (200 OK):**
```json
{
  "success": "Thread deleted successfully"
}
```

**Error Responses:**
```json
// 404 Not Found
{ "error": "Thread not found" }

// 500 Internal Server Error
{ "error": "Failed to delete thread" }
```

---

### **Error Handling**

| Status Code | Meaning | Scenario |
|------------|---------|----------|
| `200` | OK | Request successful |
| `201` | Created | Resource created (registration) |
| `400` | Bad Request | Missing/invalid fields |
| `401` | Unauthorized | Invalid/missing token |
| `404` | Not Found | Resource doesn't exist |
| `409` | Conflict | Duplicate username/email |
| `500` | Server Error | Unexpected error |

---

## 🔐 Authentication Flow

### **Complete User Journey**

```
┌─────────────────────────────────────────────────────────┐
│             USER AUTHENTICATION FLOW                    │
└─────────────────────────────────────────────────────────┘

1. LANDING PAGE
   ↓
   User visits http://localhost:5173
   ↓
   App.jsx calls checkAuth() on mount
   ├─ Retrieves token from localStorage
   ├─ Validates token with backend
   ├─ Sets isAuthenticated state
   ↓

2. SIGN UP ROUTE
   ↓
   User clicks "Sign up" → /signup
   ↓
   SignupPage.jsx renders registration form
   ↓
   User submits form with:
   ├─ username
   ├─ email
   ├─ password
   ├─ passwordConfirm
   ↓
   Frontend validates fields
   ↓
   POST /auth/register
   ↓
   Backend processes:
   ├─ Validates required fields
   ├─ Checks for duplicate username/email
   ├─ Hashes password with bcrypt (salt rounds: 10)
   ├─ Creates user in MongoDB
   ├─ Generates JWT token (expires in 7 days)
   ↓
   Returns token + user data
   ↓
   Frontend:
   ├─ Stores token in localStorage
   ├─ Updates authStore
   ├─ Redirects to /login (or auto-login)
   ↓

3. LOGIN ROUTE
   ↓
   User clicks "Log in" → /login
   ↓
   LoginPage.jsx renders login form
   ↓
   User submits form with:
   ├─ username
   ├─ password
   ↓
   Frontend validates
   ↓
   POST /auth/login
   ↓
   Backend processes:
   ├─ Finds user by username
   ├─ Compares password with hash using bcrypt
   ├─ Validates match
   ├─ Generates JWT token (expires in 7 days)
   ↓
   Returns token + user data
   ↓
   Frontend:
   ├─ Stores token in localStorage
   ├─ Updates authStore
   ├─ Redirects to /chat
   ↓

4. PROTECTED ROUTE ACCESS
   ↓
   User navigates to /chat
   ↓
   ProtectedRoute component checks isAuthenticated
   ├─ If false → Redirect to /login
   ├─ If true → Render ChatPage
   ↓
   ChatPage.jsx renders:
   ├─ Sidebar with chat history
   ├─ Main chat area
   ├─ Input field
   ↓

5. MAKING AUTHENTICATED REQUESTS
   ↓
   User sends message in ChatPage
   ↓
   handleSubmit() calls:
   ↓
   api.post('/api/chat', { threadId, message })
   ↓
   Axios request interceptor:
   ├─ Gets token from localStorage
   ├─ Adds "Authorization: Bearer <token>" header
   ├─ Sends request with header
   ↓
   Backend receives request:
   ├─ authenticateJWT middleware verifies token
   ├─ Passport JWT strategy extracts token from header
   ├─ Verifies signature with JWT_SECRET
   ├─ Checks expiration date
   ├─ Decodes token payload to get user ID
   ├─ Fetches user from database
   ├─ Attaches user to req.user
   ↓
   Route handler proceeds with req.user populated
   ↓
   Executes business logic (send message to AI)
   ↓
   Returns response with AI reply
   ↓
   Axios response interceptor:
   ├─ If status 401 (unauthorized):
   │  ├─ Token expired or invalid
   │  ├─ Remove token from localStorage
   │  ├─ Redirect to /login (optional)
   ├─ Otherwise return response
   ↓
   Frontend updates chatStore with response
   ↓

6. LOGOUT
   ↓
   User clicks logout button
   ↓
   handleLogout() → logout() from authStore
   ↓
   authStore:
   ├─ Removes token from localStorage
   ├─ Clears user state
   ├─ Sets isAuthenticated to false
   ↓
   Redirects to /login
   ↓

7. TOKEN EXPIRATION
   ↓
   Token has been valid for 7 days
   ↓
   User makes API request
   ↓
   Backend JWT strategy validates token:
   ├─ Checks expiration date
   ├─ Returns 401 Unauthorized
   ↓
   Axios response interceptor catches 401:
   ├─ Removes token from localStorage
   ├─ User is logged out
   ↓
   ProtectedRoute redirects to /login
   ↓
   User must login again
```

### **Token Storage & Security**

| Aspect | Implementation |
|--------|---------------|
| **Storage Location** | Browser localStorage |
| **Token Format** | JWT (JSON Web Token) |
| **Signature Algorithm** | HS256 (HMAC SHA-256) |
| **Secret Key** | `process.env.JWT_SECRET` |
| **Token Expiration** | 7 days |
| **Payload** | `{ id: userId, iat, exp }` |
| **Header Injection** | Axios interceptor |

### **Security Measures**

1. ✅ **Password Hashing**: bcryptjs with 10 salt rounds
2. ✅ **JWT Validation**: Signature and expiration verification
3. ✅ **CORS**: Controlled cross-origin access
4. ✅ **Protected Routes**: Frontend guards + backend middleware
5. ✅ **Token Expiration**: 7-day automatic expiration
6. ✅ **HTTP Headers**: Authorization Bearer token scheme

---

## 📜 Available Scripts

### **Backend Scripts**

```bash
# Start server (production)
npm start

# Start server with auto-reload (development)
npx nodemon server.js

# Run tests
npm test
```

### **Frontend Scripts**

```bash
# Start development server with hot reload
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview

# Run ESLint to check code quality
npm run lint
```

### **Root-Level Scripts** (Optional)

If you want to run both frontend and backend simultaneously:

```bash
# Install concurrently
npm install -g concurrently

# From project root, create package.json:
{
  "scripts": {
    "dev": "concurrently \"cd Backend && npm start\" \"cd Frontend && npm run dev\""
  }
}

# Then run:
npm run dev
```

---

## 🔒 Security Practices

### **1. Password Security**

```javascript
// bcryptjs implementation
const salt = await bcrypt.genSalt(10);        // Strong salt
const hash = await bcrypt.hash(password, salt); // Secure hash
const isValid = await bcrypt.compare(password, hash); // Safe comparison
```

**Best Practices:**
- ✅ Never store plain passwords
- ✅ Use bcryptjs with sufficient salt rounds (10+)
- ✅ Compare using bcrypt.compare() method
- ✅ Implement password strength requirements

### **2. JWT Security**

```javascript
// Token generation
const token = jwt.sign(
  { id: userId },
  process.env.JWT_SECRET,      // Strong secret
  { expiresIn: '7d' }           // Expiration time
);

// Token validation
const decoded = jwt.verify(token, process.env.JWT_SECRET);
```

**Best Practices:**
- ✅ Use strong JWT_SECRET (32+ random characters)
- ✅ Set reasonable expiration times (7 days)
- ✅ Validate token signature and expiration
- ✅ Use Bearer token scheme in Authorization header
- ✅ Never expose token in URLs

### **3. API Security**

```javascript
// CORS configuration
app.use(cors());

// Input validation
if (!username || !password) {
  return res.status(400).json({ error: "missing required fields" });
}

// Error messages (avoid leaking info)
// ❌ Wrong: { error: "User john@example.com not found" }
// ✅ Correct: { error: "Invalid credentials" }
```

**Best Practices:**
- ✅ Validate all inputs (length, type, format)
- ✅ Sanitize error messages (don't leak user info)
- ✅ Use HTTPS in production (TLS/SSL)
- ✅ Implement rate limiting for auth endpoints
- ✅ Use environment variables for secrets
- ✅ Never log sensitive data

### **4. Database Security**

```javascript
// MongoDB with authentication
MONGODB_URI=your_mongodb_connection_string

// Query parameterization (Mongoose does this automatically)
const user = await User.findOne({ username });  // Safe
```

**Best Practices:**
- ✅ Use MongoDB Atlas with authentication
- ✅ Enable SSL/TLS connections
- ✅ Use strong database passwords
- ✅ Restrict database access via IP whitelist
- ✅ Use least privilege principle for DB users
- ✅ Enable MongoDB encryption at rest

### **5. External API Security**

```javascript
// Hugging Face API
const headers = {
  Authorization: `Bearer ${process.env.HF_TOKEN}`,  // Protected token
  "Content-Type": "application/json"
};
```

**Best Practices:**
- ✅ Store API tokens in environment variables
- ✅ Rotate API tokens regularly
- ✅ Use API rate limiting
- ✅ Validate API responses
- ✅ Implement error handling for API failures
- ✅ Never expose API keys in logs/responses

### **6. Frontend Security**

```javascript
// Token storage
const token = localStorage.getItem('token');  // Client-side storage

// HTTPS headers
// X-Content-Type-Options: nosniff
// X-Frame-Options: DENY
// X-XSS-Protection: 1; mode=block
// Content-Security-Policy: default-src 'self'
```

**Best Practices:**
- ✅ Use HTTPS only in production
- ✅ Implement Content Security Policy headers
- ✅ Validate all user inputs
- ✅ Sanitize HTML content
- ✅ Use security headers (X-Frame-Options, etc.)
- ✅ Implement CSRF protection

### **7. Secrets Management Checklist**

```bash
# ✅ Before deploying:

# 1. All secrets in environment variables
echo $JWT_SECRET        # ✅ Set in CI/CD
echo $HF_TOKEN          # ✅ Set in CI/CD
echo $MONGODB_URI       # ✅ Set in CI/CD

# 2. .env file in .gitignore
cat .gitignore | grep ".env"  # ✅ Should be there

# 3. No secrets in code
grep -r "mongodb://" src/    # ❌ Should be empty
grep -r "Bearer " src/       # ❌ Should be empty

# 4. Use different secrets for each environment
PROD_JWT_SECRET != DEV_JWT_SECRET  # ✅ Different

# 5. Rotate secrets regularly
# JWT_SECRET: Every 6-12 months
# API_TOKENS: As per API provider guidelines
```

---

## 🚀 Deployment Guide

### **Prerequisites**

- GitHub account with repository
- Vercel or Netlify account (for frontend)
- Railway, Render, or Heroku account (for backend)
- MongoDB Atlas account (for database)

### **1. Prepare for Deployment**

#### **Update Backend Configuration**
```javascript
// server.js - CORS configuration for production
app.use(cors({
  origin: process.env.FRONTEND_URL || "http://localhost:5173",
  credentials: true
}));
```

#### **Update Frontend Configuration**
```javascript
// .env.production
VITE_API_URL=https://your-backend-domain.com
```

#### **Create `.gitignore`**
```gitignore
# Environment files
.env
.env.local
.env.*.local

# Dependencies
node_modules/
npm-debug.log*

# Build outputs
dist/
build/

# IDE
.vscode/
.idea/
*.swp
```

### **2. Deploy Backend**

#### **Option A: Railway**

1. **Create Railway Account**
   - Visit [railway.app](https://railway.app)
   - Sign in with GitHub

2. **Create New Project**
   - Click "New Project"
   - Select "GitHub Repo"
   - Choose your ArchwayGPT repository

3. **Configure Environment Variables**
   - Go to Variables tab
   - Add all environment variables:
     ```
     MONGODB_URI=your_mongodb_connection_string
     JWT_SECRET=your_jwt_secret
     HF_TOKEN=your_huggingface_token
     PORT=8080
     ```

4. **Deploy**
   - Railway auto-deploys on push
   - Get API URL from deployment info

#### **Option B: Render**

1. **Create Render Account**
   - Visit [render.com](https://render.com)
   - Sign in with GitHub

2. **Create New Web Service**
   - Click "New" → "Web Service"
   - Connect GitHub repository
   - Select Backend directory

3. **Configure**
   - **Name**: archwaygpt-backend
   - **Environment**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`

4. **Add Environment Variables**
   - In Environment section, add:
     ```
     MONGODB_URI=your_mongodb_connection_string
     JWT_SECRET=your_jwt_secret
     HF_TOKEN=your_huggingface_token
     ```

5. **Deploy**
   - Click "Create Web Service"

### **3. Deploy Frontend**

#### **Option A: Vercel**

1. **Create Vercel Account**
   - Visit [vercel.com](https://vercel.com)
   - Sign in with GitHub

2. **Import Project**
   - Click "New Project"
   - Import GitHub repository

3. **Configure Build**
   - **Framework**: Vite
   - **Root Directory**: Frontend
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`

4. **Add Environment Variables**
   ```
   VITE_API_URL=https://your-backend-domain.com
   ```

5. **Deploy**
   - Click "Deploy"
   - Get URL: `https://your-project.vercel.app`

#### **Option B: Netlify**

1. **Create Netlify Account**
   - Visit [netlify.com](https://netlify.com)
   - Sign in with GitHub

2. **Create New Site**
   - Click "New site from Git"
   - Select repository

3. **Configure Build**
   - **Base directory**: Frontend
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`

4. **Add Environment Variables**
   - Go to Site settings → Build & deploy → Environment
   ```
   VITE_API_URL=https://your-backend-domain.com
   ```

5. **Deploy**
   - Auto-deploys on push to main branch

### **4. Production Checklist**

```bash
# ✅ Before going live:

# 1. Test all API endpoints
curl https://api.yourdomain.com/auth/register
curl https://frontend.yourdomain.com

# 2. Verify environment variables
- JWT_SECRET is strong (32+ chars)
- HF_TOKEN is valid
- MONGODB_URI uses SSL
- FRONTEND_URL matches deployment

# 3. Update CORS settings
- Frontend URL in backend CORS
- Matches deployed frontend domain

# 4. SSL/TLS Certificates
- ✅ All services use HTTPS
- ✅ Certificates valid and not expired

# 5. Database Backups
- ✅ MongoDB Atlas backups enabled
- ✅ Backup retention policy set

# 6. Monitoring & Logging
- ✅ Error tracking enabled (Sentry, etc.)
- ✅ Performance monitoring active
- ✅ Logs aggregation set up

# 7. Security Headers
- ✅ HSTS enabled
- ✅ CSP headers configured
- ✅ X-Frame-Options set

# 8. Final Testing
npm run build          # ✅ No build errors
npm run lint          # ✅ No linting errors
# Manual testing of signup → login → chat flow
```

### **5. CI/CD Pipeline**

#### **GitHub Actions Example** (`.github/workflows/deploy.yml`)

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
      
      - name: Install & Test Backend
        run: |
          cd Backend
          npm install
          npm test
      
      - name: Install & Build Frontend
        run: |
          cd Frontend
          npm install
          npm run build
          npm run lint
      
      - name: Deploy to Vercel (Frontend)
        uses: vercel/action@master
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
      
      - name: Deploy to Railway (Backend)
        # Railway auto-deploys on push
        run: echo "Auto-deployed by Railway"
```

---

## 🔮 Future Improvements

### **Phase 1: Core Features**
- [ ] User profile management and customization
- [ ] Chat history search functionality
- [ ] Conversation export (PDF, JSON, Markdown)
- [ ] Thread sorting and filtering options
- [ ] Rich text editor with code highlighting

### **Phase 2: Advanced Features**
- [ ] Multi-model AI selection (GPT-4, Claude, etc.)
- [ ] Conversation sharing with public links
- [ ] Collaborative chat (multiple users)
- [ ] Voice input and text-to-speech
- [ ] Image upload and analysis

### **Phase 3: User Experience**
- [ ] User preferences and settings panel
- [ ] Custom AI personality configurations
- [ ] Dark/Light mode toggle
- [ ] Keyboard shortcuts
- [ ] Drag-and-drop file uploads

### **Phase 4: Enterprise Features**
- [ ] User roles and permissions (admin, moderator, user)
- [ ] Team workspaces with shared threads
- [ ] Usage analytics and reporting
- [ ] API rate limiting per user
- [ ] Audit logs for compliance

### **Phase 5: Performance & Optimization**
- [ ] Message pagination/virtualization
- [ ] Response caching strategy
- [ ] Database query optimization
- [ ] CDN integration for static assets
- [ ] Service worker for offline support

### **Phase 6: Integrations**
- [ ] Slack bot integration
- [ ] Discord bot integration
- [ ] Email digest of conversations
- [ ] Calendar event generation from chats
- [ ] Database/CRM integrations

### **Phase 7: Security & Compliance**
- [ ] Two-factor authentication (2FA)
- [ ] OAuth integration (Google, GitHub)
- [ ] Data encryption at rest
- [ ] GDPR compliance features
- [ ] SOC 2 compliance audit

### **Phase 8: Analytics**
- [ ] User engagement metrics
- [ ] AI response quality scoring
- [ ] Conversation sentiment analysis
- [ ] Popular topics/questions tracking
- [ ] Performance dashboards

---

## 🤝 Contributing Guide

We welcome contributions from the community! Here's how you can help:

### **1. Fork the Repository**

```bash
# Click "Fork" button on GitHub
# Clone your fork
git clone https://github.com/YOUR_USERNAME/ArchwayGPT.git
cd ArchwayGPT
```

### **2. Create a Feature Branch**

```bash
git checkout -b feature/your-feature-name
# or for bug fixes:
git checkout -b fix/bug-description
```

### **3. Make Your Changes**

- Follow the existing code style
- Write clear, descriptive commit messages
- Keep commits atomic (one feature per commit)
- Update documentation if needed

### **4. Commit Your Changes**

```bash
git add .
git commit -m "feat: add user profile customization"
# Types: feat, fix, docs, style, refactor, test, chore
```

### **5. Push to Your Fork**

```bash
git push origin feature/your-feature-name
```

### **6. Create a Pull Request**

- Go to GitHub and click "New Pull Request"
- Compare your branch with main
- Add a clear title and description
- Link any related issues
- Submit for review

### **7. Code Review Process**

- Maintainers will review your code
- Make requested changes if needed
- Once approved, your PR will be merged

### **Contribution Guidelines**

- ✅ Write clean, readable code
- ✅ Follow existing code conventions
- ✅ Comment complex logic
- ✅ Test your changes
- ✅ Update documentation
- ✅ Keep commits small and focused

### **Reporting Issues**

Before creating an issue, check if it already exists:

1. Go to [Issues page](https://github.com/RajShah-code/ArchwayGPT/issues)
2. Search for related issues
3. If not found, click "New Issue"
4. Choose a template (Bug Report, Feature Request, etc.)
5. Fill in all details
6. Submit

### **Code Standards**

```javascript
// ✅ Good: Clear, readable, documented
async function generateAIResponse(prompt) {
  const response = await query({
    messages: [{ role: 'user', content: prompt }],
    model: MODEL_NAME,
    max_tokens: 2048,
  });
  return response?.choices?.[0]?.message?.content?.trim();
}

// ❌ Bad: Unclear, no comments, poor naming
async function q(p) {
  const r = await query({ m: [{ r: 'u', c: p }], model: 'mistral' });
  return r?.c?.[0]?.m?.c?.trim();
}
```

---

## 📄 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

### **MIT License Summary**

You are free to:
- ✅ Use commercially
- ✅ Modify the code
- ✅ Distribute
- ✅ Private use

With the condition:
- ⚠️ Include license and copyright notice

---

## 👤 Author

**Raj Shah**

- GitHub: [@RajShah-code](https://github.com/RajShah-code)
- Email: [contact@rajshah.dev](mailto:contact@rajshah.dev)
- Portfolio: [rajshah.dev](https://rajshah.dev)

### **Contributors**

- [List will be updated as community contributions come in]

### **Acknowledgments**

- **Hugging Face** - For the open models and inference API
- **MongoDB Atlas** - For reliable cloud database hosting
- **Open Source Community** - For all the fantastic libraries used

---

## 📞 Support & Contact

### **Getting Help**

1. **Documentation**: Check this README first
2. **Issues**: Search existing [GitHub Issues](https://github.com/RajShah-code/ArchwayGPT/issues)
3. **Discussions**: Join [GitHub Discussions](https://github.com/RajShah-code/ArchwayGPT/discussions)
4. **Email**: Reach out to the author

### **Reporting Security Issues**

For security vulnerabilities, please **do not** open a public issue. Instead:
1. Email: [security@rajshah.dev](mailto:security@rajshah.dev)
2. Include: Description, steps to reproduce, potential impact
3. Do not disclose publicly until a fix is available

---

## 📊 Project Statistics

| Metric | Value |
|--------|-------|
| **Lines of Code** | ~2,500+ |
| **Frontend Files** | 10+ |
| **Backend Files** | 10+ |
| **API Endpoints** | 7 |
| **Database Collections** | 2 |
| **Tech Stack Size** | 25+ libraries |
| **Build Time** | ~30 seconds |
| **Production Ready** | ✅ Yes |

---

## 🗺️ Roadmap

### **Current Version: 1.0.0**
- ✅ User authentication (JWT)
- ✅ Chat interface with AI responses
- ✅ Thread management
- ✅ Responsive UI
- ✅ MongoDB integration

### **Upcoming: 1.1.0** (Q3 2026)
- 🔄 User settings and preferences
- 🔄 Conversation search
- 🔄 Export conversations

### **Planned: 2.0.0** (Q4 2026)
- 🔄 Multi-model AI support
- 🔄 Conversation sharing
- 🔄 Team collaboration

---

## 🎓 Learning Resources

- **React Hooks**: [React Documentation](https://react.dev)
- **Express.js**: [Express Guide](https://expressjs.com)
- **MongoDB**: [MongoDB University](https://university.mongodb.com)
- **JWT**: [jwt.io](https://jwt.io)
- **Zustand**: [Zustand Documentation](https://github.com/pmndrs/zustand)
- **Tailwind CSS**: [Tailwind Docs](https://tailwindcss.com)

---

## 📝 Changelog

### **Version 1.0.0** - Initial Release
- Initial project setup
- User authentication system
- Chat interface implementation
- Thread management
- AI integration with Hugging Face
- Responsive design
- Full documentation

---

<div align="center">

### ⭐ If you find this project helpful, please consider giving it a star!

[![GitHub stars](https://img.shields.io/github/stars/RajShah-code/ArchwayGPT?style=social)](https://github.com/RajShah-code/ArchwayGPT)
[![GitHub forks](https://img.shields.io/github/forks/RajShah-code/ArchwayGPT?style=social)](https://github.com/RajShah-code/ArchwayGPT)
[![GitHub watchers](https://img.shields.io/github/watchers/RajShah-code/ArchwayGPT?style=social)](https://github.com/RajShah-code/ArchwayGPT)

**Made with ❤️ by Raj Shah**

[⬆ Back to Top](#-archwwaygpt)

</div>
