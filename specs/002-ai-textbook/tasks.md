# Tasks: Physical AI & Humanoid Robotics Textbook

**Feature**: 002-ai-textbook
**Date**: 2025-12-11
**Plan**: [plan.md](./plan.md)
**Spec**: [spec.md](./spec.md)
**Status**: Ready for Implementation

## Implementation Strategy

**MVP Scope**: User Story 1 (Access Interactive Textbook) with basic Docusaurus setup and one sample chapter. This delivers core textbook functionality that students can navigate and read.

**Incremental Delivery**:
- Phase 1: Setup basic Docusaurus textbook structure
- Phase 2: Implement User Story 1 (core textbook access)
- Phase 3: Implement User Stories 2-3 (auth and AI content generation)
- Phase 4: Implement User Stories 4-5 (personalization and translation)

## Dependencies

- **US1 (P1)**: Independent - forms the foundation
- **US2 (P2)**: Depends on US1 (requires textbook structure)
- **US3 (P2)**: Depends on US1 (requires textbook structure)
- **US4 (P3)**: Depends on US1, US2 (requires user profiles)
- **US5 (P3)**: Depends on US1 (can be parallel with US4)

## Parallel Execution Examples

- **US1 Tasks**: T001-T020 can be executed in parallel with proper file separation
- **Chapter Creation**: Weeks 1-13 can be developed in parallel by different subagents
- **UI Components**: Personalization and translation buttons can be developed in parallel

---

## Phase 1: Setup (Project Initialization)

- [ ] T001 Create project directory structure: docs/, src/, static/, backend/
- [ ] T002 Initialize Node.js project with package.json for Docusaurus
- [ ] T003 Install Docusaurus v3 with classic template
- [ ] T004 Configure TypeScript support in project
- [ ] T005 Create initial docusaurus.config.js with basic site metadata
- [ ] T006 Create initial sidebars.js structure for 4 modules and 13 weeks
- [ ] T007 Setup GitHub Pages deployment configuration
- [ ] T008 Create base folder structure in docs/: week-01/ through week-13/, module-1-ros2/, module-2-gazebo-unity/, module-3-nvidia-isaac/, module-4-vision-language-action/, capstone/
- [ ] T009 Create src/components/ directory structure for custom components
- [ ] T010 Create static/img/ directory structure for diagrams and assets

---

## Phase 2: Foundational (Blocking Prerequisites)

- [ ] T011 Create base homepage in docs/index.md with course introduction
- [ ] T012 Configure navbar with appropriate links and course structure
- [ ] T013 Implement basic sidebar navigation with collapsible modules
- [ ] T014 Create chapter template in docs/_template.md with required sections
- [ ] T015 Setup Docusaurus plugins: search, Mermaid diagrams, code blocks
- [ ] T016 Configure basic styling in src/css/custom.css for academic theme
- [ ] T017 Create base layout component for consistent chapter structure
- [ ] T018 Setup basic routing for textbook navigation
- [ ] T019 Test basic Docusaurus functionality with `npm start`
- [ ] T020 Create initial README with project setup instructions

---

## Phase 3: US1 - Access Interactive Textbook (P1)

- [ ] T021 [P] [US1] Create /docs/week-1/intro-physical-ai.md with complete chapter structure
- [ ] T022 [P] [US1] Create /docs/week-2/physical-laws.md with complete chapter structure
- [ ] T023 [P] [US1] Create /docs/week-3/ros-basics.md with complete chapter structure
- [ ] T024 [P] [US1] Create /docs/week-4/ros-actions.md with complete chapter structure
- [ ] T025 [P] [US1] Create /docs/week-5/ros-sensors.md with complete chapter structure
- [ ] T026 [P] [US1] Create /docs/week-6/gazebo-sim.md with complete chapter structure
- [ ] T027 [P] [US1] Create /docs/week-7/unity-robotics.md with complete chapter structure
- [ ] T028 [P] [US1] Create /docs/week-8/isaac-basics.md with complete chapter structure
- [ ] T029 [P] [US1] Create /docs/week-9/isaac-perception.md with complete chapter structure
- [ ] T030 [P] [US1] Create /docs/week-10/sim-to-real.md with complete chapter structure
- [ ] T031 [P] [US1] Create /docs/week-11/humanoid-kinematics.md with complete chapter structure
- [ ] T032 [P] [US1] Create /docs/week-12/locomotion.md with complete chapter structure
- [ ] T033 [P] [US1] Create /docs/week-13/vla.md with complete chapter structure
- [ ] T034 [P] [US1] Create /docs/capstone/humanoid-project.md with complete project structure
- [ ] T035 [P] [US1] Create module overview pages for each of the 4 modules
- [ ] T036 [P] [US1] Add learning objectives section to each chapter
- [ ] T037 [P] [US1] Add theory content section to each chapter
- [ ] T038 [P] [US1] Add practical labs section to each chapter
- [ ] T039 [P] [US1] Add example code section to each chapter
- [ ] T040 [P] [US1] Add diagrams placeholders to each chapter
- [ ] T041 [P] [US1] Add assignments section to each chapter
- [ ] T042 [P] [US1] Add summary section to each chapter
- [ ] T043 [US1] Update sidebars.js to include all 13 weeks and modules
- [ ] T044 [US1] Implement navigation between chapters with prev/next buttons
- [ ] T045 [US1] Test textbook navigation and accessibility
- [ ] T046 [US1] Verify all 13 weeks of content are accessible via sidebar
- [ ] T047 [US1] Independent test: Students can navigate through all 13 weeks of content organized by modules

---

## Phase 4: US2 - Create User Account and Profile (P2)

- [ ] T048 [US2] Setup better-auth configuration in backend/
- [ ] T049 [US2] Create user authentication API endpoints
- [ ] T050 [US2] Implement email signup functionality
- [ ] T051 [US2] Implement email login functionality
- [ ] T052 [US2] Add Google OAuth configuration (optional)
- [ ] T053 [US2] Create user profile model based on data-model.md
- [ ] T054 [US2] Implement user profile creation with hardware specs
- [ ] T055 [US2] Implement user profile creation with software experience
- [ ] T056 [US2] Implement user profile creation with math level
- [ ] T057 [US2] Implement user profile creation with robotics familiarity
- [ ] T058 [US2] Store user profiles in Neon Postgres database
- [ ] T059 [US2] Create signup survey form with all required fields
- [ ] T060 [US2] Create user profile page to view/edit profile
- [ ] T061 [US2] Add authentication UI components to Docusaurus theme
- [ ] T062 [US2] Implement secure session management
- [ ] T063 [US2] Test user registration flow
- [ ] T064 [US2] Test user login flow
- [ ] T065 [US2] Independent test: Students can sign up using email or Google OAuth, complete the survey about their background, and have their profile stored securely

---

## Phase 5: US3 - Generate Content with AI Subagents (P2)

- [ ] T066 [US3] Create /spec/chapter_template.md with complete chapter structure
- [ ] T067 [US3] Implement chapter_generator subagent configuration
- [ ] T068 [US3] Implement chapter_refiner subagent configuration
- [ ] T069 [US3] Implement module_planner subagent configuration
- [ ] T070 [US3] Implement summarizer subagent configuration
- [ ] T071 [US3] Implement image_generator subagent configuration
- [ ] T072 [US3] Configure Claude Code integration for content generation
- [ ] T073 [US3] Implement MCP GitHub automation for file creation
- [ ] T074 [US3] Implement MCP GitHub automation for file updates
- [ ] T075 [US3] Create command workflow for /sp.tasks chapter generation
- [ ] T076 [US3] Test chapter_generator with sample input
- [ ] T077 [US3] Test chapter_refiner with sample content
- [ ] T078 [US3] Test image_generator for diagram creation
- [ ] T079 [US3] Verify AI-generated content follows textbook structure
- [ ] T080 [US3] Implement content validation to ensure technical accuracy
- [ ] T081 [US3] Test complete AI content generation workflow
- [ ] T082 [US3] Independent test: Authors can use Claude Code subagents to generate chapters, diagrams, and assessments through the Spec-Kit Plus workflow

---

## Phase 6: US4 - Personalize Learning Content (P3)

- [ ] T083 [P] [US4] Create src/components/PersonalizeButton/PersonalizeButton.jsx
- [ ] T084 [P] [US4] Create src/components/PersonalizeButton/PersonalizeButton.module.css
- [ ] T085 [P] [US4] Create backend API endpoint for personalization
- [ ] T086 [US4] Implement personalization algorithm based on user profile
- [ ] T087 [US4] Create ChapterPersonalization model based on data-model.md
- [ ] T088 [US4] Implement difficulty adjustment based on user experience
- [ ] T089 [US4] Implement content adaptation for hardware specifications
- [ ] T090 [US4] Implement caching for personalized content versions
- [ ] T091 [US4] Add personalization toggle to chapter UI
- [ ] T092 [US4] Implement personalized content rendering
- [ ] T093 [US4] Store personalized versions in context memory
- [ ] T094 [US4] Test personalization with different user profiles
- [ ] T095 [US4] Verify personalized content maintains technical accuracy
- [ ] T096 [US4] Independent test: Students can click the personalization button and see content adjusted for their background, hardware, and skill level

---

## Phase 7: US5 - Translate Content to Urdu (P3)

- [ ] T097 [P] [US5] Create src/components/UrduTranslationButton/UrduTranslationButton.jsx
- [ ] T098 [P] [US5] Create src/components/UrduTranslationButton/UrduTranslationButton.module.css
- [ ] T099 [P] [US5] Create backend API endpoint for Urdu translation
- [ ] T100 [US5] Implement internal LLM inference for translation
- [ ] T101 [US5] Create translation cache to avoid repeated processing
- [ ] T102 [US5] Implement Urdu rendering in chapter UI
- [ ] T103 [US5] Add toggle switch for English/Urdu in chapter UI
- [ ] T104 [US5] Implement side-by-side English-Urdu view option
- [ ] T105 [US5] Test translation quality and accuracy
- [ ] T106 [US5] Implement translation progress indicators
- [ ] T107 [US5] Add translation caching with expiration
- [ ] T108 [US5] Test translation performance with large chapters
- [ ] T109 [US5] Independent test: Students can click the "Translate to Urdu" button and see the chapter content in Urdu

---

## Phase 8: Polish & Cross-Cutting Concerns

- [ ] T110 Update all chapters to meet Flesch-Kincaid Grade 11-14 readability level
- [ ] T111 Implement responsive design for mobile devices
- [ ] T112 Add accessibility features (screen reader support, keyboard navigation)
- [ ] T113 Implement performance optimizations for fast loading
- [ ] T114 Add analytics for tracking user engagement
- [ ] T115 Create 90-second demo video script
- [ ] T116 Record 90-second demo video showcasing all features
- [ ] T117 Conduct end-to-end testing of all user stories
- [ ] T118 Deploy to GitHub Pages for production
- [ ] T119 Verify GitHub Pages deployment works correctly
- [ ] T120 Document any remaining issues or future improvements