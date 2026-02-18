# API Contracts: AI-Native Docusaurus Textbook for Physical AI & Humanoid Robotics

**Feature**: AI-Native Docusaurus Textbook for Physical AI & Humanoid Robotics
**Date**: 2025-12-12
**Designer**: Claude Code

## Overview

This document defines the API contracts for the backend services that support the AI-Native Docusaurus textbook. The backend is built with FastAPI and provides services for authentication, personalization, translation, and future RAG functionality.

## Authentication API

### POST /api/auth/signup
**Description**: Register a new user account

**Request**:
```json
{
  "email": "user@example.com",
  "password": "SecurePassword123!",
  "name": "John Doe",
  "background_level": "intermediate"
}
```

**Response (201 Created)**:
```json
{
  "id": "uuid-string",
  "email": "user@example.com",
  "name": "John Doe",
  "background_level": "intermediate",
  "language_preference": "en",
  "created_at": "2025-12-12T10:30:00Z",
  "access_token": "jwt-token-string",
  "refresh_token": "refresh-token-string"
}
```

**Validation**:
- Email must be valid format
- Password must be at least 8 characters with mixed case, numbers, and symbols
- Background level must be "beginner", "intermediate", or "advanced"

### POST /api/auth/login
**Description**: Authenticate user and return tokens

**Request**:
```json
{
  "email": "user@example.com",
  "password": "SecurePassword123!"
}
```

**Response (200 OK)**:
```json
{
  "access_token": "jwt-token-string",
  "refresh_token": "refresh-token-string",
  "user": {
    "id": "uuid-string",
    "email": "user@example.com",
    "name": "John Doe",
    "background_level": "intermediate",
    "language_preference": "en"
  }
}
```

**Response (401 Unauthorized)**:
```json
{
  "detail": "Invalid credentials"
}
```

### POST /api/auth/logout
**Description**: Logout user and invalidate tokens

**Request Headers**:
```
Authorization: Bearer {access_token}
```

**Response (200 OK)**:
```json
{
  "message": "Successfully logged out"
}
```

## User Preferences API

### GET /api/user/preferences
**Description**: Get current user's preferences

**Request Headers**:
```
Authorization: Bearer {access_token}
```

**Response (200 OK)**:
```json
{
  "user_id": "uuid-string",
  "difficulty_override": "default",
  "learning_style": "mixed",
  "technical_depth": "intermediate",
  "hide_advanced_sections": false,
  "created_at": "2025-12-12T10:30:00Z",
  "updated_at": "2025-12-12T10:30:00Z"
}
```

### PUT /api/user/preferences
**Description**: Update user's preferences

**Request Headers**:
```
Authorization: Bearer {access_token}
Content-Type: application/json
```

**Request**:
```json
{
  "difficulty_override": "easier",
  "learning_style": "visual",
  "technical_depth": "basic",
  "hide_advanced_sections": true
}
```

**Response (200 OK)**:
```json
{
  "user_id": "uuid-string",
  "difficulty_override": "easier",
  "learning_style": "visual",
  "technical_depth": "basic",
  "hide_advanced_sections": true,
  "created_at": "2025-12-12T10:30:00Z",
  "updated_at": "2025-12-12T10:35:00Z"
}
```

## Chapter Content API

### GET /api/chapters/{module_id}/{week_number}/{chapter_number}
**Description**: Get chapter content with personalization applied

**Request Headers**:
```
Authorization: Bearer {access_token} (optional)
```

**Query Parameters**:
- `language` (optional): "en" or "ur" (default: user's preference or "en")

**Response (200 OK)**:
```json
{
  "id": "uuid-string",
  "module_id": "module-1-ros2",
  "week_number": 3,
  "chapter_number": 1,
  "title": "ROS 2 Fundamentals",
  "learning_objectives": ["objective 1", "objective 2"],
  "theory_content": "Main content here...",
  "examples": "Example content here...",
  "code_samples": "Code examples here...",
  "hands_on_lab": "Lab exercise here...",
  "assignments": "Assignment questions here...",
  "quiz_questions": [
    {
      "id": "q1",
      "question": "Sample question?",
      "options": ["A", "B", "C", "D"],
      "correct_answer": "A"
    }
  ],
  "personalized": true,
  "personalization_applied": {
    "difficulty_level": "intermediate",
    "learning_style": "mixed"
  }
}
```

## Translation API

### POST /api/translate/urdu
**Description**: Translate chapter content to Urdu

**Request Headers**:
```
Authorization: Bearer {access_token}
Content-Type: application/json
```

**Request**:
```json
{
  "chapter_id": "uuid-string",
  "sections": ["theory_content", "examples", "assignments"] // Optional: specific sections to translate
}
```

**Response (200 OK)**:
```json
{
  "chapter_id": "uuid-string",
  "translation_id": "uuid-string",
  "translated_content": {
    "learning_objectives_ur": "Translated objectives...",
    "theory_content_ur": "Translated theory...",
    "examples_ur": "Translated examples...",
    "code_samples_ur": "Code with preserved technical terms...",
    "hands_on_lab_ur": "Translated lab...",
    "assignments_ur": "Translated assignments...",
    "quiz_questions_ur": [
      {
        "id": "q1",
        "question_ur": "Translated question?",
        "options_ur": ["A", "B", "C", "D"],
        "correct_answer": "A"
      }
    ]
  },
  "translated_at": "2025-12-12T10:35:00Z"
}
```

## Personalization API

### POST /api/personalize/chapter
**Description**: Get personalized version of a chapter based on user profile

**Request Headers**:
```
Authorization: Bearer {access_token}
Content-Type: application/json
```

**Request**:
```json
{
  "chapter_id": "uuid-string",
  "personalization_options": {
    "difficulty": "intermediate", // beginner, intermediate, advanced
    "learning_style": "mixed",   // visual, text, hands_on, mixed
    "technical_depth": "intermediate" // basic, intermediate, advanced
  }
}
```

**Response (200 OK)**:
```json
{
  "chapter_id": "uuid-string",
  "personalized_content": {
    "theory_content": "Adapted content based on preferences...",
    "examples": "Examples adjusted for difficulty level...",
    "hands_on_lab": "Lab exercise modified for learning style...",
    "assignments": "Assignments tailored to technical depth..."
  },
  "applied_modifications": {
    "difficulty_level": "intermediate",
    "learning_style": "mixed",
    "technical_depth": "intermediate"
  }
}
```

## Curriculum Navigation API

### GET /api/curriculum/modules
**Description**: Get all modules in the curriculum

**Response (200 OK)**:
```json
[
  {
    "id": "module-0-intro",
    "module_number": 0,
    "name": "Introduction to Physical AI",
    "description": "Foundations of Physical AI",
    "start_week": 1,
    "end_week": 2,
    "chapters": [
      {
        "id": "chapter-uuid",
        "week_number": 1,
        "chapter_number": 1,
        "title": "Physical AI Foundations",
        "slug": "physical-ai-foundations"
      }
    ]
  }
]
```

### GET /api/curriculum/progress
**Description**: Get user's progress through the curriculum

**Request Headers**:
```
Authorization: Bearer {access_token}
```

**Response (200 OK)**:
```json
{
  "user_id": "uuid-string",
  "total_modules": 6,
  "completed_modules": 1,
  "total_chapters": 52,
  "completed_chapters": 5,
  "progress_percentage": 9.6,
  "current_module": "module-1-ros2",
  "current_chapter": "chapter-uuid",
  "module_progress": [
    {
      "module_id": "module-0-intro",
      "completed_chapters": 4,
      "total_chapters": 4,
      "progress_percentage": 100
    },
    {
      "module_id": "module-1-ros2",
      "completed_chapters": 1,
      "total_chapters": 9,
      "progress_percentage": 11
    }
  ]
}
```

## RAG Preparation API (Future Implementation)

### POST /api/embed
**Description**: Prepare content for RAG system (placeholder for future)

**Request Headers**:
```
Authorization: Bearer {access_token}
Content-Type: application/json
```

**Request**:
```json
{
  "content_type": "chapter", // chapter, section, text
  "content_id": "uuid-string",
  "text": "Text to be embedded for RAG"
}
```

**Response (200 OK)**:
```json
{
  "embedding_id": "uuid-string",
  "status": "queued_for_embedding"
}
```

### POST /api/chat
**Description**: Chat with textbook content (placeholder for future)

**Request Headers**:
```
Authorization: Bearer {access_token}
Content-Type: application/json
```

**Request**:
```json
{
  "query": "What is ROS 2?",
  "context": "chapter-uuid", // Optional: limit to specific chapter
  "max_tokens": 500
}
```

**Response (200 OK)**:
```json
{
  "response": "Answer based on textbook content...",
  "sources": ["chapter-uuid", "section-reference"],
  "confidence": 0.85
}
```

## Error Responses

All endpoints may return the following standard error responses:

### 400 Bad Request
```json
{
  "detail": "Validation error: {specific error message}"
}
```

### 401 Unauthorized
```json
{
  "detail": "Authentication required"
}
```

### 403 Forbidden
```json
{
  "detail": "Access forbidden"
}
```

### 404 Not Found
```json
{
  "detail": "Resource not found"
}
```

### 500 Internal Server Error
```json
{
  "detail": "Internal server error"
}
```

## Security Considerations

- All sensitive endpoints require JWT authentication
- Passwords are hashed using bcrypt
- Input validation on all request parameters
- Rate limiting to prevent abuse
- HTTPS required in production
- JWT tokens have appropriate expiration times