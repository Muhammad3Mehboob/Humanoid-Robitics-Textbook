# Quickstart Guide: AI-Native Docusaurus Textbook for Physical AI & Humanoid Robotics

**Feature**: AI-Native Docusaurus Textbook for Physical AI & Humanoid Robotics
**Date**: 2025-12-12
**Guide**: Claude Code

## Overview

This quickstart guide provides the essential information to begin development of the AI-Native Docusaurus textbook for Physical AI & Humanoid Robotics. The system includes a Docusaurus frontend for the textbook content, a FastAPI backend for user services, and an AI-powered content generation system.

## Prerequisites

### System Requirements
- Node.js 18+ for Docusaurus frontend
- Python 3.11+ for FastAPI backend
- Git for version control
- Access to Neon Postgres (for user data)
- Access to Qdrant Cloud (for future RAG features)

### Development Tools
- Claude Code (for AI-powered content generation)
- Docusaurus CLI tools
- FastAPI development tools
- Git client

## Project Structure

```
ai-native-physical-ai-textbook/
├── docs/                    # Docusaurus content (chapters, modules)
│   ├── module-0-intro/
│   ├── module-1-ros2/
│   ├── module-2-simulation/
│   ├── module-3-isaac/
│   ├── module-4-vla/
│   ├── module-5-humanoid/
│   └── static/
├── src/                     # Docusaurus custom components
│   ├── pages/
│   ├── components/
│   ├── api/                 # API integration utilities
│   └── utils/
├── backend/                 # FastAPI backend services
│   ├── main.py              # Main application entry point
│   ├── auth/                # Authentication services
│   ├── personalization/     # Personalization services
│   ├── translation/         # Translation services
│   └── rag/                 # RAG preparation services
├── static/                  # Static assets (images, files)
├── rag-base/                # RAG-ready folder structure
│   ├── embeddings/
│   └── processed-chapters/
├── docusaurus.config.js     # Docusaurus configuration
├── sidebar.js               # Navigation configuration
├── package.json             # Frontend dependencies
├── requirements.txt         # Backend dependencies
└── README.md                # Project documentation
```

## Setting Up the Development Environment

### 1. Clone the Repository
```bash
git clone https://github.com/username/ai-native-physical-ai-textbook.git
cd ai-native-physical-ai-textbook
```

### 2. Frontend Setup (Docusaurus)
```bash
# Navigate to project root
cd ai-native-physical-ai-textbook

# Install frontend dependencies
npm install

# Start Docusaurus development server
npm start
```

The Docusaurus development server will be available at `http://localhost:3000`.

### 3. Backend Setup (FastAPI)
```bash
# Navigate to backend directory
cd backend

# Create virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install backend dependencies
pip install -r requirements.txt

# Set environment variables
export DATABASE_URL="your_neon_postgres_connection_string"
export JWT_SECRET_KEY="your_jwt_secret_key"
export QDRANT_URL="your_qdrant_cloud_url"

# Start the backend server
uvicorn main:app --reload --port 8000
```

The backend API will be available at `http://localhost:8000`.

## Key Configuration Files

### Docusaurus Configuration (`docusaurus.config.js`)
- Site metadata (title, description, organization)
- Plugin configurations (search, i18n for Urdu translation)
- Custom components registration
- Navigation and sidebar settings

### API Endpoints
The backend provides the following key endpoints:
- Authentication: `/api/auth/signup`, `/api/auth/login`
- User preferences: `/api/user/preferences`
- Chapter content: `/api/chapters/{module}/{week}/{chapter}`
- Translation: `/api/translate/urdu`
- Personalization: `/api/personalize/chapter`
- Curriculum: `/api/curriculum/modules`, `/api/curriculum/progress`

## Multi-Agent Content Generation

The system uses Claude Code subagents for automated content generation:

### 1. Book Structure Agent
- Creates the folder structure for modules and weeks
- Generates navigation configuration
- Sets up initial chapter files

### 2. Chapter Writer Agent
- Generates content following the curriculum structure
- Creates learning objectives, theory, examples, code samples, labs, assignments, and quizzes
- Ensures technical accuracy for robotics concepts

### 3. Refactor Agent
- Ensures consistent formatting across all chapters
- Validates content structure and quality
- Checks for adherence to curriculum requirements

### 4. Urdu Translation Agent
- Translates content while preserving technical accuracy
- Maintains formatting and structure
- Uses appropriate terminology for technical concepts

### 5. Personalization Agent
- Modifies content based on user profile
- Adjusts difficulty, learning style, and technical depth
- Updates examples and explanations accordingly

### 6. Repo Automation Agent
- Commits changes to the repository
- Manages version control operations
- Ensures proper file organization

## Core Development Workflow

### 1. Adding New Content
1. Use the Chapter Writer Agent to generate new chapters
2. Review and refine content as needed
3. Add to appropriate module/week directory
4. Update sidebar.js to include new content in navigation

### 2. Implementing Features
1. Backend features: Add to the FastAPI backend with proper API contracts
2. Frontend features: Create React components in src/components/
3. Integration: Connect frontend to backend via API calls

### 3. Testing Changes
1. Frontend: Run `npm run build` to ensure Docusaurus builds correctly
2. Backend: Run API tests to validate endpoints
3. Integration: Test frontend-backend communication

## Environment Variables

### Backend (.env file in backend directory)
```
DATABASE_URL=your_neon_postgres_connection_string
JWT_SECRET_KEY=your_secure_jwt_secret
QDRANT_URL=your_qdrant_cloud_url
QDRANT_API_KEY=your_qdrant_api_key
```

### Frontend (environment-specific)
- API_BASE_URL: Base URL for backend API calls

## Deployment

### Frontend (GitHub Pages)
1. Build the Docusaurus site: `npm run build`
2. Deploy to GitHub Pages using the configured settings
3. Ensure proper base URL configuration

### Backend (Railway/Render)
1. Deploy FastAPI application to Railway or Render
2. Configure environment variables
3. Set up database connections
4. Monitor application health

## Key Integration Points

### 1. Authentication Integration
- Docusaurus components call backend auth endpoints
- JWT tokens stored in browser local storage
- Protected routes check authentication status

### 2. Personalization Integration
- User preferences stored in backend database
- Frontend requests personalized content from backend
- Content adapts based on user profile and preferences

### 3. Translation Integration
- Translation requests sent to backend translation service
- Urdu content returned and displayed in Docusaurus
- Language preference remembered across sessions

## Testing the System

### 1. Manual Testing Checklist
- [ ] Docusaurus site builds and deploys successfully
- [ ] User can create account and log in
- [ ] Personalization features work correctly
- [ ] Urdu translation toggle functions properly
- [ ] All curriculum navigation works
- [ ] Chapter content follows specified structure
- [ ] Multi-agent generation works as expected

### 2. API Testing
- Test all endpoints in the API contracts document
- Verify authentication and authorization
- Validate data model constraints
- Check error handling

## Next Steps

1. Complete the initial Docusaurus setup with basic content structure
2. Implement the backend API services
3. Integrate authentication and user management
4. Add personalization and translation features
5. Generate the full curriculum content using AI agents
6. Test and refine the system
7. Deploy to production

## Troubleshooting

### Common Issues
- **Build errors**: Check Node.js and Python versions match requirements
- **API connection failures**: Verify backend is running and environment variables are set
- **Database connection issues**: Confirm Neon Postgres connection string is correct
- **Translation errors**: Ensure proper API keys and translation services are configured

### Getting Help
- Review the API contracts document for endpoint specifications
- Check the data model for field definitions and constraints
- Consult the research document for architectural decisions