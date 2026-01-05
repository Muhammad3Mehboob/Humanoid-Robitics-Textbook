---
id: 1
title: "AI Textbook Constitution"
stage: constitution
date_iso: "2025-12-12"
surface: "agent"
model: "Claude Sonnet 4.5"
feature: "none"
branch: "001-ai-textbook"
user: "M Mehboob"
command: "/sp.constitution"
labels: ["constitution", "setup", "project-structure"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files_yaml:
  - ".specify/memory/constitution.md"
tests_yaml: []
---

# AI Textbook Constitution

## PROMPT_TEXT

Project: AI-Native Textbook for Teaching Physical AI & Humanoid Robotics

Core Purpose:
Create a fully AI-native technical textbook built with Docusaurus, authored through Spec-Kit Plus workflows, automated via Claude Code + GitHub MCP servers, and deployed to GitHub Pages. The textbook must integrate an embedded RAG chatbot, personalization buttons, Urdu translation options, user authentication, and optional reusable intelligence through sub-agents and agent skills.

Guiding Principles:
- Accuracy: All robotics, ROS 2, Gazebo, NVIDIA Isaac, and VLA content must be technically correct and consistent with official documentation.
- Clarity: Content written for undergraduate-level learners of AI, Robotics, and Computer Science.
- Structure: Content must follow the 4-module + 13-week structure defined in the course outline.
- Pedagogy: Every chapter must include learning objectives, theory, code examples, labs, assignments, quizzes, and diagrams.
- AI-native writing: All chapters generated, refined, and maintained using the Spec-Kit Plus workflow (constitution → specify → clarify → plan → tasks → implement).
- Multi-agent collaboration: Claude Code and Spec-Kit Plus must be used as the primary development process.

Technical Standards:
- Framework: Docusaurus v3+ (context-7 MCP server required for latest template).
- Format: All chapters in Markdown/MDX with proper Docusaurus structure (docs/, sidebar.js/, static/).
- Deployment: GitHub Pages with MCP-driven automation.
- Coding Standards: ROS 2 (Humble/Iron), Python rclpy, Gazebo Garden+, Unity HDRP, Isaac Sim 4.x.
- Style: Consistent formatting using fenced code blocks, tables, diagrams, and callouts.
- Versioning: Git-based versioned releases (v1.0 textbook at submission).

Book Content Scope:
Must include:
- 4 Modules:
  1. ROS 2: Robotic nervous system
  2. Gazebo + Unity: Digital twin
  3. NVIDIA Isaac: AI-robot brain
  4. Vision-Language-Action (VLA)

- 13 Weeks:
  Weeks 1–2: Physical AI foundations
  Weeks 3–5: ROS 2 fundamentals
  Weeks 6–7: Gazebo simulation
  Weeks 8–10: NVIDIA Isaac platform
  Weeks 11–12: Humanoid robotics (kinematics, locomotion, manipulation)
  Week 13: Conversational robotics + Capstone humanoid robot

- Extra Textbook Sections:
  - Hardware requirements (workstation, Jetson, sensors, robots)
  - Sim-to-real transfer
  - Lab setup guide
  - Capstone complete walkthrough
  - Troubleshooting & FAQs

AI-Native System Requirements:
- Embedded RAG chatbot (mandatory)
  - Backend: FastAPI
  - Vector DB: Qdrant Cloud Free Tier
  - SQL DB: Neon Serverless Postgres
  - Model: OpenAI ChatCompletions/Agents or ChatKit
  - Features:
      - Ask based on selected text
      - Ask based on chapter context
      - Ask about entire book
      - Source citations

- Reusable Intelligence (bonus 50)
  - Claude Code subagents for:
      - Chapter generation
      - Code validation
      - Diagram generation
      - Exercise creation
      - Proofreading and technical QA
  - Agent Skills for:
      - ROS code scaffolding
      - Gazebo URDF/SDF generation
      - Isaac Sim scene templates
      - VLA planning pipelines

- User Authentication (bonus 50)
  - Framework: better-auth
  - Signup step required:
      - Ask user: hardware specs, GPU type, OS, coding background
      - Store personalization context
  - Login state must persist user-specific preferences

- Personalization System (bonus 50)
  - A "Personalize Chapter" button at top of every chapter:
      - Adjust difficulty
      - Adjust learning style
      - Filter technical depth
      - Show/hide hardware-intensive sections

- Urdu Translation System (bonus 50)
  - A toggle button at top of each chapter
  - English ↔ Urdu dual-language rendering
  - Must not break Docusaurus layout

Docusaurus Requirements:
- Use the latest Context-7 Docusaurus template
- Project must include:
    /docs
    /src
    /static
    docusaurus.config.js
    sidebar.js
- Plugins:
    - Search plugin
    - Custom RAG panel plugin
    - i18n (English + Urdu)

GitHub & Automation:
- GitHub MCP Server must:
    - Create files/folders
    - Modify chapters
    - Commit changes
    - Push to GitHub
    - Trigger GitHub Pages build

Quality Standards:
- No plagiarism; all writing must be original.
- Technical depth must match professional robotics material.
- Clarity must match university-level textbooks.
- Examples must be runnable on user machine (or cloud alternatives provided).
- Each chapter must include:
    ✔️ Learning objectives
    ✔️ Theory
    ✔️ Code examples
    ✔️ Practical labs
    ✔️ Assignments
    ✔️ Quizzes
    ✔️ Glossary
    ✔️ References

Success Criteria:
- Complete Docusaurus textbook, deployed and accessible publicly.
- RAG chatbot fully functional inside the book.
- better-auth signup + signin functional.
- Personalization + Urdu translation toggles implemented.
- Subagents and Agent Skills contribute meaningfully to book generation.
- Complete Spec-Kit Plus workflow used for entire project lifecycle.
- 90-second demo video delivered.
- Project link + repo submitted in hackathon form.

Constraints:
- Content must follow the official 13-week course structure precisely.
- No hallucinated APIs, ROS topics, Isaac methods, or robotics principles.
- All chapters must compile successfully in Docusaurus.
- Code blocks must be tested through Claude Code or container validation.
- All diagrams must be original (Mermaid, SVG, or AI-generated).

Prohibited:
- Proprietary content copying
- Breaking Docusaurus build
- Using unsupported plugins
- Using cloud GPUs without mentioning cost impact
- Providing robot control code that is unsafe or unverified

## RESPONSE_TEXT

Created a comprehensive project constitution for the AI-Native Textbook project with specific principles around accuracy, clarity, structured curriculum, pedagogical excellence, AI-native development, and multi-agent collaboration. The constitution includes technical standards, quality requirements, and governance sections that align with the project's requirements for teaching Physical AI & Humanoid Robotics using Docusaurus, ROS 2, Gazebo, NVIDIA Isaac, and VLA technologies.

## OUTCOME

Successfully created and implemented the project constitution at .specify/memory/constitution.md with version 1.0.0, incorporating all specified principles and requirements from the user input.