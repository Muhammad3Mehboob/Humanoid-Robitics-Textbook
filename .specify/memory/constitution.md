<!-- Sync Impact Report -->
<!--
Version change: 0.0.0 -> 1.0.0 (MAJOR: Initial population of constitution with detailed content)
Modified principles:
  - PRINCIPLE_1_NAME -> Clarity
  - PRINCIPLE_2_NAME -> Beginner Friendly
  - PRINCIPLE_3_NAME -> Technical Accuracy
  - PRINCIPLE_4_NAME -> Step-by-Step Teaching
  - PRINCIPLE_5_NAME -> AI-Native Book
  - PRINCIPLE_6_NAME -> No Installation Required
Added principles:
  - Reusable Intelligence
  - Authentication & Personalization
Added sections:
  - Development Standards
  - Constraints
  - Success Criteria
Removed sections: None
Templates requiring updates:
  - .specify/templates/plan-template.md: ⚠ pending
  - .specify/templates/spec-template.md: ⚠ pending
  - .specify/templates/tasks-template.md: ⚠ pending
  - .specify/templates/commands/*.md: ⚠ pending
Follow-up TODOs:
  - RATIFICATION_DATE: Original adoption date is unknown.
-->
# Physical AI & Humanoid Robotics — AI-Native Textbook Constitution

## Core Principles

### Clarity
Every definition and explanation MUST be provided in simple English and support Roman Urdu for maximum accessibility to beginners.

### Beginner Friendly
The textbook MUST assume no prior robotics experience and guide students through concepts with progressive difficulty.

### Technical Accuracy
All concepts related to ROS2, Gazebo, NVIDIA Isaac, and VLA robots MUST be technically correct and up-to-date.

### Step-by-Step Teaching
Each chapter MUST build upon previously introduced concepts, ensuring a logical and understandable learning progression.

### AI-Native Book
The textbook MUST leverage AI-generated diagrams, simplified flows, and practical examples to enhance learning.

### No Installation Required
The textbook MUST focus on conceptual understanding rather than requiring local system setup or complex installations for learning.

### Reusable Intelligence
Key actions and pedagogical elements MUST be implemented as reusable AI skills (e.g., chapter-summary, exercise-generator, translate-roman-urdu, personalize-learning-path, code-explainer, quiz-scoring). Each chapter MUST include metadata that maps to one or more reusable skills for later automation and reuse across chapters and projects.

### Authentication & Personalization
The book scaffold MUST include authentication hooks (Better-Auth or equivalent) and a signup flow that captures software experience, hardware experience, and preferred learning pace. This authentication MUST enable personalization features such as tailored chapter sequencing, optional full Urdu translation, and enabling/disabling advanced examples per user profile. Placeholders and API hooks MUST be present.

## Development Standards

Each chapter MUST include:
- Clear English explanation
- Roman Urdu translation (only for key concepts)
- Diagrams (AI-generated)
- Real-world robotics example
- Exercises (simple → medium → challenge)
- Review questions

Book Format:
- Built with Docusaurus
- Mobile-friendly layout
- Sidebar chapter navigation
- GitHub Pages deployment

## Constraints

- Modules: 6 (fixed, syllabus-defined)
- Chapters: 18 (fixed, syllabus-defined)
- No out-of-syllabus advanced math
- No coding-heavy tasks (only conceptual explanation allowed)
- Only Python examples where necessary
- Textbook MUST be understandable in 10–15 minutes per chapter

## Success Criteria

- Student understands Physical AI, sensors, and robot perception
- Student understands ROS2 flow (nodes → topics → services → URDF)
- Student understands simulation pipeline (Gazebo + Unity)
- Student understands Isaac Sim + Isaac ROS concepts
- Student understands VLA concept and voice-to-action pipeline
- Student can conceptually assemble a simulated humanoid robot
- Judges can read the book and understand everything clearly
- Book looks clean, structured, and professional
- English + Roman Urdu explanations help beginners learn faster
- Reusable Intelligence: Reusable skill manifests exist (e.g., ai-skills/manifest.json) and each chapter includes reusable_skills frontmatter entries.
- Authentication: Signup/signin pages and client hooks exist in the repo scaffold with fields for personalization; chapter frontmatter supports requires_auth and personalize_options.

## Governance

This Constitution supersedes all other project practices. Amendments require documentation, approval, and a migration plan. All Pull Requests and reviews MUST verify compliance with these principles. Complexity MUST be justified.

**Version**: 1.0.0 | **Ratified**: TODO(RATIFICATION_DATE) | **Last Amended**: 2025-12-07