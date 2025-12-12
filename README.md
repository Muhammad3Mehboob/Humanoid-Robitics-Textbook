# AI-Native Physical AI & Humanoid Robotics Textbook

This is an AI-Native Docusaurus textbook for teaching Physical AI & Humanoid Robotics with user authentication, Urdu translation, personalization, and multi-agent automation. The textbook follows a 13-week, 4-module curriculum structure with hands-on labs, code examples, assignments, and quizzes.

## Features

- **Structured Curriculum**: 13-week, 4-module curriculum covering ROS 2, Simulation, NVIDIA Isaac, VLA, and Humanoid Robotics
- **User Authentication**: Sign up and login with better-auth
- **Urdu Translation**: 1-click Urdu translation system for all chapters
- **Personalization**: Content adapts based on user's technical background (beginner/intermediate/advanced)
- **AI-Native Content**: Chapters generated using multi-agent automation
- **RAG-Ready**: Prepared for future RAG chatbot integration

## Installation

```bash
# Clone the repository
git clone https://github.com/your-username/ai-native-physical-ai-textbook.git
cd ai-native-physical-ai-textbook

# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build
```

## Local Development

```bash
npm start
```

This command starts a local development server and opens up a browser window. Most changes are reflected live without having to restart the server.

## Backend Setup

This project includes a FastAPI backend for user authentication, personalization, and translation services:

```bash
# Navigate to backend directory (after creating it)
cd backend

# Install Python dependencies
pip install fastapi uvicorn python-multipart python-jose[cryptography] passlib[bcrypt] python-dotenv

# Run the backend server
uvicorn main:app --reload
```

## Build

```bash
npm run build
```

This command generates static content into the `build` directory and can be served using any static contents hosting service.

## Deployment

Using SSH:

```bash
USE_SSH=true npm run deploy
```

Not using SSH:

```bash
GIT_USER=<Your GitHub username> npm run deploy
```

If you are using GitHub pages for hosting, this command is a convenient way to build the website and push to the `gh-pages` branch.
