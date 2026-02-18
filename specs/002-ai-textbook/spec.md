# Feature Specification: Physical AI & Humanoid Robotics Textbook

**Feature Branch**: `002-ai-textbook`
**Created**: 2025-12-11
**Status**: Draft
**Input**: User description: "/sp.specify

title: Physical AI & Humanoid Robotics Textbook — Full Specification
version: 1.0
owner: Author (You)
reviewers: Spec-Kit Plus • Claude Code • GitHub MCP • Context-7 MCP

purpose:
  This /sp.specify converts the constitution into detailed, operational,
  unambiguous requirements for implementation. It defines exactly WHAT must
  be built inside the Docusaurus textbook, AI workflows, book generators,
  RAG pipeline (later), user auth, personalization, and Urdu translation.

scope:
  - Single repository containing:
      • Docusaurus v3 textbook
      • Spec-Kit Plus AI writing workflows
      • Claude Code-based authoring automation
      • MCP agents (GitHub + Context-7)
      • Optional: auth + personalization + Urdu translation
  - Academic course: 13-week + 4 modules + intro + humanoid robotics chapters

## 1. Product Description

### 1.1 Primary Deliverable
A Docusaurus textbook titled
"Teaching Physical AI & Humanoid Robotics — AI-Native Textbook"
generated and maintained through Spec-Kit Plus workflows.

### 1.2 Secondary Deliverables
- Automated book-writing system using Claude Code subagents
- GitHub MCP + Context-7 MCP integration
- User signup/signin using better-auth
- Button-based personalization
- Button-based Urdu translation
- RAG chatbot integration (implemented after book)

## 2. Core Features (Required)

### 2.1 Docusaurus Textbook
- Organized by weeks, modules, and capstone
- All chapters stored in /docs
- Sidebar auto-generated
- The textbook is fully Spec-driven:
    - /sp.plan produces chapters
    - /sp.tasks produces task lists
    - /sp.implement produces chapter content

### 2.2 AI-Native Workflow
- Claude Code used as the main code assistant
- Spec-Kit Plus used for producing:
    - Constitutions
    - Specifications
    - Plans
    - Tasks
    - Implementations
- All writing is done via a reproducible spec-based workflow

### 2.3 GitHub MCP Server
- Automates filesystem edits
- Supports:
    - create file
    - update file
    - read file
    - list dir
- Used by Claude Code to write the textbook

### 2.4 Context-7 MCP Server
- Used for context storage
- Maintains:
    - course_learnings
    - module_overview
    - chapter_memory
    - personalization_memory

### 2.5 Course Structure
- Weeks 1–2: Foundations
- Weeks 3–5: ROS 2
- Weeks 6–7: Gazebo + Unity
- Weeks 8–10: NVIDIA Isaac
- Weeks 11–12: Humanoid robotics
- Week 13: Vision-Language-Action
- Capstone: Full humanoid build + simulation + control

Each week has:
- Objectives
- Theory
- Practical labs
- Example code
- Diagrams
- Assignments

### 2.6 Publication Requirements
- Deploy to GitHub Pages
- Repo must include:
    - /docs/
    - /spec/
    - /mcp/
    - /auth/
    - /personalize/
    - /translate/
    - /static/
    - /rag/ (later)

## 3. Bonus Features

### 3.1 Reusable Intelligence System (Claude Code Subagents)
Subagent categories:
  - chapter_generator
  - chapter_refiner
  - module_planner
  - image_generator
  - summarizer

Workflow:
- User issues command → subagent drafts → Spec-Kit validates → MCP writes file.

### 3.2 User Auth (better-auth)
- Email signup
- Email login
- Google OAuth (optional)
- Signup survey:
    - hardware experience
    - software experience
    - math level
    - robotics familiarity

Profile stored in /context/user_profile.json

### 3.3 Personalization
Chapter page includes button that:
- rewrites chapter for user background
- adjusts difficulty
- stores result in context memory

### 3.4 Urdu Translation
Each chapter has:
- "Translate to Urdu" button
- Internal LLM inference
- Urdu output rendered inline or toggle-based

## 4. Future Feature (After Book)

### 4.1 RAG Chatbot
- Inputs: textbook → selected text → chapter context
- Backend: FastAPI + Qdrant + Neon Postgres
- Frontend: Chat widget inside Docusaurus

## 5. Technical Requirements

### 5.1 Repository Layout
root/
  docs/
  src/
  spec/
  mcp/
  auth/
  personalize/
  translate/
  static/
  rag/

### 5.2 Tooling
- Node.js 20+
- Docusaurus v3
- better-auth
- TypeScript
- FastAPI (later)

### 5.3 Development Rules
- All chapters generated through Spec-Kit Plus
- All edits via Claude Code + MCP
- Manual edits only for styling/diagrams

## 6. Acceptance Criteria

### 6.1 Book Completeness
- All 13 weeks
- All 4 modules
- Humanoid robotics
- Vision-Language-Action
- Capstone project

### 6.2 Workflow Correctness
- /sp.plan → valid plan
- /sp.tasks → actionable
- /sp.implement → complete chapter
- Claude Code can generate entire chapter

### 6.3 Bonus Criteria
- Auth works
- Personalization works
- Urdu translation works
- Subagents functional

## 7. Constraints
- No additional chapters
- No external APIs for translation
- RAG after book only
- All content spec-driven

## 8. Deliverables
- GitHub repo
- Live GitHub Pages site
- Demo video
- WhatsApp number"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Access Interactive Textbook (Priority: P1)

A student accesses the Docusaurus-based textbook to learn about Physical AI & Humanoid Robotics. They can navigate through the 13-week course organized into 4 modules, access learning objectives, theory, practical labs, example code, diagrams, and assignments for each week.

**Why this priority**: This is the core functionality - without access to the textbook content, no other features provide value to the primary user.

**Independent Test**: Students can navigate through all 13 weeks of content organized by modules, view all learning materials, and complete assignments. This delivers the primary educational value of the textbook.

**Acceptance Scenarios**:

1. **Given** a student accesses the textbook website, **When** they navigate through the sidebar, **Then** they can access all 4 modules and 13 weeks of content
2. **Given** a student is viewing a chapter, **When** they look for learning objectives, theory, practical labs, example code, diagrams, and assignments, **Then** all these elements are clearly presented and accessible

---

### User Story 2 - Create User Account and Profile (Priority: P2)

A student creates an account and provides information about their hardware specs, software experience, and robotics background level. This information is used to personalize their learning experience.

**Why this priority**: User profiles enable personalization which enhances the learning experience, and user authentication is required for tracking progress.

**Independent Test**: Students can sign up using email or Google OAuth, complete the survey about their background, and have their profile stored securely. This enables tracking and personalization.

**Acceptance Scenarios**:

1. **Given** a student wants to create an account, **When** they fill in email, password, and background survey, **Then** their account is created and profile information is stored
2. **Given** a student has an account, **When** they log in, **Then** their profile information is accessible for personalization

---

### User Story 3 - Personalize Learning Content (Priority: P3)

A student can adjust the textbook content to match their background, hardware, and skill level by clicking a "Personalize for Me" button on each chapter page.

**Why this priority**: Personalization enhances learning effectiveness by adapting content to individual needs, making the textbook more accessible to diverse learners.

**Independent Test**: Students can click the personalization button and see content adjusted for their background, hardware, and skill level. This delivers customized learning experience.

**Acceptance Scenarios**:

1. **Given** a student is viewing a chapter, **When** they click "Personalize for Me", **Then** the content adjusts based on their profile information
2. **Given** a student has different hardware specs, **When** they view content requiring specific hardware, **Then** the content adapts to their available resources

---

### User Story 4 - Translate Content to Urdu (Priority: P3)

A student can translate textbook content to Urdu using a button on each chapter page, making the educational material accessible to Urdu-speaking learners.

**Why this priority**: Bilingual support expands the textbook's reach to non-English speaking students, increasing accessibility.

**Independent Test**: Students can click the "Translate to Urdu" button and see the chapter content in Urdu. This enables Urdu-speaking students to access the material.

**Acceptance Scenarios**:

1. **Given** a student is viewing a chapter, **When** they click "Translate to Urdu", **Then** the content is displayed in Urdu
2. **Given** a student has toggled to Urdu, **When** they navigate to another chapter, **Then** they can choose to maintain Urdu or switch back to English

---

### User Story 5 - Generate Content with AI Subagents (Priority: P2)

An author or educator can use AI subagents to generate textbook content, including chapters, diagrams, code examples, and assessments, following the spec-driven development workflow.

**Why this priority**: AI automation enables rapid content creation and maintenance, making the textbook scalable and updatable.

**Independent Test**: Authors can use Claude Code subagents to generate chapters, diagrams, and assessments through the Spec-Kit Plus workflow. This delivers efficient content creation.

**Acceptance Scenarios**:

1. **Given** an author needs to create content, **When** they use the chapter_generator subagent, **Then** a complete chapter is generated following the textbook structure
2. **Given** an author needs visual content, **When** they use the image_generator subagent, **Then** relevant diagrams and images are created

---

### Edge Cases

- What happens when a student has limited hardware capabilities but the content requires advanced specs?
- How does the system handle students with different levels of robotics experience in the same course?
- What happens when the Urdu translation service is unavailable?
- How does the system handle very large textbook content that might impact performance?
- What happens when AI-generated content needs human review or correction?

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST provide access to a Docusaurus-based textbook with 13 weeks of content organized into 4 modules
- **FR-002**: System MUST include all required course materials: learning objectives, theory, practical labs, example code, diagrams, and assignments for each week
- **FR-003**: Users MUST be able to create accounts with email signup and optional Google OAuth
- **FR-004**: System MUST collect user profile information including hardware experience, software experience, math level, and robotics familiarity
- **FR-005**: System MUST provide a "Personalize for Me" button that adjusts content based on user profile
- **FR-006**: System MUST provide a "Translate to Urdu" button that converts chapter content to Urdu
- **FR-007**: System MUST support AI subagents for content generation (chapter_generator, image_generator, etc.)
- **FR-008**: System MUST store user profiles securely in a database
- **FR-009**: System MUST maintain sidebar navigation organized by modules and weeks
- **FR-010**: System MUST support GitHub Pages deployment for public hosting
- **FR-011**: System MUST integrate with GitHub MCP server for automated file operations
- **FR-012**: System MUST integrate with Context-7 MCP server for context storage

### Key Entities

- **Student**: Represents a learner accessing the textbook; includes profile information about hardware, software experience, and robotics background
- **Chapter**: Represents a week's worth of content; includes learning objectives, theory, practical labs, example code, diagrams, and assignments
- **Module**: Represents a collection of chapters focused on a specific topic; includes ROS 2, Gazebo + Unity, NVIDIA Isaac, Vision-Language-Action
- **UserProfile**: Contains user information including hardware specs (GPU, RAM, OS), software experience (ROS 2, Python, CV, AI), and robotics background level
- **Course**: Represents the complete 13-week Physical AI & Humanoid Robotics course with 4 modules
- **AI_Subagent**: Represents automated content generation tools including chapter_generator, image_generator, and other Claude Code subagents

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Students can access all 13 weeks of content organized into 4 modules within 30 seconds of landing on the textbook website
- **SC-002**: Students can create accounts and complete the background survey in under 5 minutes
- **SC-003**: 90% of students can successfully use the personalization feature to adjust content for their background
- **SC-004**: 95% of students can translate content to Urdu and back with accurate rendering
- **SC-005**: Authors can generate a complete chapter using AI subagents in under 10 minutes
- **SC-006**: The textbook supports 1000 concurrent users without performance degradation
- **SC-007**: 95% of students successfully complete at least 80% of the course assignments
- **SC-008**: The GitHub Pages deployment completes successfully in under 5 minutes
- **SC-009**: All 4 modules and 13 weeks of content are fully accessible and error-free