# Data Model: Physical AI & Humanoid Robotics Textbook

**Feature**: 002-ai-textbook
**Date**: 2025-12-11
**Status**: Design

## Overview

This document defines the data models for the Physical AI & Humanoid Robotics Textbook project, including user data, content structure, and system entities.

## Core Entities

### 1. Student/User

**Purpose**: Represents a learner accessing the textbook

**Fields**:
- `id`: Unique identifier (UUID/string)
- `email`: User's email address (string, required, unique, valid email format)
- `name`: Full name (string, required)
- `createdAt`: Account creation timestamp (ISO 8601 datetime)
- `lastLoginAt`: Last login timestamp (ISO 8601 datetime)
- `hardwareSpecs`: Object containing hardware information
  - `gpu`: GPU model and specs (string)
  - `ram`: RAM amount in GB (number)
  - `os`: Operating system (string)
- `softwareExperience`: Object containing software experience
  - `ros2`: ROS 2 experience level (enum: beginner, intermediate, advanced)
  - `python`: Python experience level (enum: beginner, intermediate, advanced)
  - `computerVision`: CV experience level (enum: beginner, intermediate, advanced)
  - `ai`: AI experience level (enum: beginner, intermediate, advanced)
- `roboticsBackground`: Experience level (enum: beginner, intermediate, advanced)
- `mathLevel`: Mathematical background (enum: high-school, undergraduate, graduate)
- `personalizationPreferences`: Object for content customization
- `progress`: Object tracking course completion

**Relationships**:
- One-to-many with CourseProgress
- One-to-many with AssignmentSubmissions (future)

**Validation Rules**:
- Email must be unique and valid format
- All experience levels must be from defined enum values
- Hardware specs must be valid strings or null

### 2. Chapter

**Purpose**: Represents a week's worth of content in the textbook

**Fields**:
- `id`: Unique identifier (string, follows pattern: "week-{number}-{topic}")
- `title`: Chapter title (string, required)
- `module`: Module identifier (string, required, references Module)
- `weekNumber`: Week in the course (number, required, 1-13)
- `learningObjectives`: Array of learning objectives (string[], required)
- `theoryContent`: Main theoretical content (string, required)
- `practicalLabs`: Lab exercises content (string, required)
- `exampleCode`: Code examples (string, required)
- `diagrams`: Array of diagram references (string[], required)
- `assignments`: Array of assignment objects
  - `title`: Assignment title (string)
  - `description`: Assignment details (string)
  - `difficulty`: Enum (easy, medium, hard)
- `summary`: Chapter summary (string, required)
- `quizQuestions`: Array of quiz questions
- `createdAt`: Creation timestamp (ISO 8601 datetime)
- `updatedAt`: Last update timestamp (ISO 8601 datetime)
- `authors`: Array of author names (string[])

**Relationships**:
- Belongs to one Module
- One-to-many with ChapterViews (future)
- One-to-many with AssignmentSubmissions (future)

**Validation Rules**:
- Week number must be between 1-13
- All required fields must be present
- Content must follow Flesch-Kincaid Grade 11-14 readability level

### 3. Module

**Purpose**: Represents a collection of chapters focused on a specific topic

**Fields**:
- `id`: Unique identifier (string, e.g., "module-1-ros2")
- `title`: Module title (string, required)
- `description`: Module description (string, required)
- `moduleNumber`: Module sequence number (number, required, 1-4)
- `chapters`: Array of chapter IDs (string[], required)
- `learningOutcomes`: Array of expected learning outcomes (string[], required)
- `prerequisites`: Prerequisites for the module (string[])
- `estimatedDuration`: Estimated completion time in hours (number, required)

**Relationships**:
- One-to-many with Chapters
- One-to-many with ModuleProgress (future)

**Validation Rules**:
- Module number must be between 1-4
- Must have at least one chapter
- All required fields must be present

### 4. Course

**Purpose**: Represents the complete 13-week Physical AI & Humanoid Robotics course

**Fields**:
- `id`: Unique identifier (string, "physical-ai-humanoid-robotics")
- `title`: Course title (string, required)
- `description`: Course description (string, required)
- `modules`: Array of module IDs (string[], required, length 4)
- `totalWeeks`: Total weeks (number, required, 13)
- `learningObjectives`: Overall course objectives (string[], required)
- `prerequisites`: Course prerequisites (string[])
- `instructors`: Array of instructor names (string[])
- `createdAt`: Creation timestamp (ISO 8601 datetime)

**Relationships**:
- One-to-many with Modules
- One-to-many with CourseEnrollments (future)

**Validation Rules**:
- Must have exactly 4 modules
- Total weeks must be 13
- All required fields must be present

### 5. UserProfile

**Purpose**: Contains user-specific information for personalization

**Fields**:
- `userId`: Reference to Student (string, required, foreign key)
- `hardwareSpecs`: Hardware specifications (object, same as Student.hardwareSpecs)
- `softwareExperience`: Software experience (object, same as Student.softwareExperience)
- `roboticsBackground`: Robotics background level (enum: beginner, intermediate, advanced)
- `mathLevel`: Mathematical background (enum: high-school, undergraduate, graduate)
- `learningPreferences`: Object containing learning preferences
  - `contentDifficulty`: Preferred difficulty level (enum: beginner, intermediate, advanced)
  - `learningStyle`: Preferred learning style (enum: visual, auditory, reading, kinesthetic)
  - `timeAvailability`: Available study time (enum: 1-2h/week, 3-5h/week, 6-10h/week)
- `personalizedContentCache`: Cached personalized content versions (object)
- `lastPersonalizationUpdate`: Timestamp of last personalization update (ISO 8601 datetime)

**Relationships**:
- Belongs to one Student (userId)

**Validation Rules**:
- UserId must reference an existing Student
- All enum values must be from defined options

### 6. CourseProgress

**Purpose**: Tracks a student's progress through the course

**Fields**:
- `id`: Unique identifier (UUID)
- `userId`: Reference to Student (string, required, foreign key)
- `courseId`: Reference to Course (string, required, foreign key)
- `currentModule`: Current module number (number)
- `currentWeek`: Current week number (number)
- `completedChapters`: Array of completed chapter IDs (string[])
- `chapterProgress`: Object mapping chapter IDs to progress data
  - `completedAt`: Completion timestamp (ISO 8601 datetime)
  - `timeSpent`: Time spent on chapter in minutes (number)
  - `quizScore`: Quiz score percentage (number, 0-100)
  - `personalizedVersionUsed`: Boolean indicating if personalized version was used
- `overallProgress`: Percentage of course completed (number, 0-100)
- `startedAt`: Course start timestamp (ISO 8601 datetime)
- `completedAt`: Course completion timestamp (ISO 8601 datetime, nullable)

**Relationships**:
- Belongs to one Student (userId)
- Belongs to one Course (courseId)

**Validation Rules**:
- UserId and CourseId must reference existing entities
- Progress percentage must be between 0-100
- Quiz scores must be between 0-100

### 7. ChapterPersonalization

**Purpose**: Stores personalized versions of chapters for users

**Fields**:
- `id`: Unique identifier (UUID)
- `chapterId`: Reference to Chapter (string, required, foreign key)
- `userId`: Reference to Student (string, required, foreign key)
- `personalizedContent`: Object containing personalized content
  - `learningObjectives`: Personalized objectives (string[])
  - `theoryContent`: Personalized theory (string)
  - `practicalLabs`: Personalized labs (string)
  - `exampleCode`: Personalized code examples (string)
  - `difficultyLevel`: Adjusted difficulty (enum: beginner, intermediate, advanced)
  - `complexityAdjustments`: How content was simplified or enhanced (string)
- `createdAt`: Creation timestamp (ISO 8601 datetime)
- `cacheExpiry`: When cache expires (ISO 8601 datetime)

**Relationships**:
- Belongs to one Chapter (chapterId)
- Belongs to one Student (userId)

**Validation Rules**:
- ChapterId and UserId must reference existing entities
- Personalized content must maintain technical accuracy

## State Transitions

### Student Account States
1. `registered` → `activated` (when email is verified)
2. `activated` → `profile_complete` (when profile survey is completed)

### Course Progress States
1. `enrolled` → `in_progress` (when first chapter is accessed)
2. `in_progress` → `completed` (when all chapters are completed)
3. `in_progress` → `on_hold` (when user stops engaging for extended period)

## Indexes

### Required Indexes
- Students: email (unique)
- Chapters: module, weekNumber (composite)
- Modules: moduleNumber (unique per course)
- CourseProgress: userId, courseId (composite, unique)
- ChapterPersonalization: chapterId, userId (composite, unique)