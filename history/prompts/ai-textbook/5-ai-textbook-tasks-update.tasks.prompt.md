---
id: 5
title: "AI Textbook Tasks Update"
stage: tasks
date_iso: "2025-12-12"
surface: "agent"
model: "Claude Sonnet 4.5"
feature: "ai-textbook"
branch: "001-ai-textbook"
user: "M Mehboob"
command: "/sp.tasks"
labels: ["tasks", "textbook", "docusaurus", "ai-education"]
links:
  spec: "specs/001-ai-textbook/spec.md"
  ticket: null
  adr: null
  pr: null
files_yaml:
  - "specs/001-ai-textbook/tasks.md"
tests_yaml: []
---

# AI Textbook Tasks Update

## PROMPT_TEXT

/sp.tasks

Goal:
Break the full /sp.plan into atomic, parallel-ready tasks that can be executed by Claude Code subagents (Structure Agent, Chapter Writer Agent, Urdu Agent, Personalization Agent, Repo Automation Agent). All tasks must map 1:1 to the architecture and specs.

---

Task Group 1 — Repository + Docusaurus Setup

[1.1] Create GitHub repository: `ai-native-physical-ai-textbook`
[1.2] Initialize Docusaurus using classic template
[1.3] Configure baseUrl + organizationName + projectName
[1.4] Add GitHub Pages deploy workflow (GitHub Actions)
[1.5] Create base folders:
      /docs
      /static/img
      /rag-base
[1.6] Add placeholder README with project purpose + installation steps
[1.7] Commit + push initial project to GitHub

Agent: Repo Automation Agent

---

Task Group 2 — Book Folder Architecture

[2.1] Inside /docs, create module folders:
      module-0-intro
      module-1-ros2
      module-2-simulation
      module-3-isaac
      module-4-vla
      module-5-humanoid

[2.2] Inside each module, create week folders:
      week-01 ... week-13 (assigned according to curriculum)

[2.3] Generate sidebar.js entries auto-mapped to folder structure
[2.4] Validate Docusaurus routing for all modules and weeks

Agent: Book Structure Agent

---

Task Group 3 — Core Chapter Generation (Module by Module)

For each chapter (approx 50–70 total):

[3.x] Generate chapter content using mandatory template:
      - Learning Objectives
      - Theory
      - Examples
      - Code Samples
      - Hands-on Lab
      - Assignments
      - Quiz (5 MCQ)

[3.x.y] Ensure content matches week topic + module
[3.x.z] Save as: chapter-XX-<slug>.md

Modules:

3A — Module 0 (Intro)
3B — Module 1 (ROS 2)
3C — Module 2 (Simulation: Gazebo + Unity)
3D — Module 3 (NVIDIA Isaac)
3E — Module 4 (VLA)
3F — Module 5 (Humanoid Robotics + Hardware chapters)

Agent: Chapter Writer Agent

---

Task Group 4 — Capstone Build (Week 13)

[4.1] Create capstone folder week-13
[4.2] Generate capstone overview chapter
[4.3] Create chapters for:
      - Vision-Language perception pipeline
      - Control stack (ROS 2 nodes)
      - Motion planning
      - Policy execution
      - Simulation workflow
      - Evaluation metrics
[4.4] Insert diagrams/images placeholders
[4.5] Refactor all capstone chapters for formatting

Agent: Chapter Writer Agent + Refactor Agent

---

Task Group 5 — Formatting + Quality Consistency

[5.1] Run Refactor Agent on all chapters:
      - Fix headings
      - Standardize tables
      - Standardize code blocks
      - Check markdown anchors
[5.2] Validate Docusaurus compile with MDX loader
[5.3] Fix broken links + missing imports

Agent: Refactor Agent

---

Task Group 6 — Urdu Translation System

Backend:

[6.1] Create FastAPI backend folder /backend
[6.2] Add /api/translate/urdu endpoint
[6.3] Implement translation pipeline wrapper
[6.4] Connect backend to Docusaurus via fetch requests

Frontend:

[6.5] Add "Translate to Urdu" button to chapter page layout
[6.6] Implement UI logic to replace markdown content with Urdu version
[6.7] Add language state into global context

Content:

[6.8] Urdu Translation Agent generates Urdu versions upon request
[6.9] Ensure formatting is preserved 100%

Agent: Urdu Translation Agent

---

Task Group 7 — Personalization System

Backend:

[7.1] Add `/api/auth/signup` using better-auth
[7.2] Add `/api/auth/login`
[7.3] Save user background level in Neon Postgres:
       - beginner
       - intermediate
       - advanced
[7.4] Add `/api/user/preferences`

Frontend:

[7.5] Add Auth UI in `/src/components/auth/*`
[7.6] Add "Personalize Chapter" button on each chapter page
[7.7] Add logic to fetch personalized content from backend

Content:

[7.8] Personalization Agent modifies:
       - Examples complexity
       - Lab difficulty
       - Additional guidance text
[7.9] Replace chapter body with personalized version

Agent: Personalization Agent

---

Task Group 8 — Multi-Agent Intelligence Layer

[8.1] Define subagents:
      - Structure Agent
      - Chapter Writer Agent
      - Refactor Agent
      - Urdu Agent
      - Personalization Agent
      - Repo Automation Agent

[8.2] Create reusable command templates:
      generate_chapter()
      translate_chapter()
      personalize_chapter()

[8.3] Create orchestration script:
      /agents/runner.json or similar

Agent: All subagents

---

Task Group 9 — RAG Readiness (Structure Only)

[9.1] Create /rag-base/embeddings
[9.2] Create /rag-base/processed-chapters
[9.3] Create FastAPI placeholders:
      - /embed
      - /chat
[9.4] Add Qdrant schema JSON file
[9.5] Add instructions in README

Agent: Repo Automation Agent

---

Task Group 10 — Deployment + Testing

[10.1] Test Docusaurus build locally
[10.2] Fix compile errors
[10.3] Deploy Docusaurus to GitHub Pages
[10.4] Deploy backend to Railway/Render
[10.5] Connect frontend to backend URLs
[10.6] Final formatting review across all modules
[10.7] Smoke test workflow:
       - Chapter generation
       - Translation
       - Personalization
       - Auth
[10.8] Document full project in README

Agent: Repo Automation Agent + Refactor Agent

---

Task Group 11 — Final Hackathon Submission

[11.1] Write 90-second demo script
[11.2] Capture screen demo with narration
[11.3] Package submission notes
[11.4] Add WhatsApp number
[11.5] Submit GitHub link + live site

Agent: Human + Repo Automation Agent

---

Completion Definition:
All modules, weeks, chapters implemented
Auth + Urdu + personalization working
Docusaurus deployed
Backend deployed
Multi-agent pipeline automated
Capstone built
RAG-ready structure created
Submission package complete
fix all isses and update

## RESPONSE_TEXT

Successfully updated the tasks.md file to address the critical issue identified in the analysis. The constitution requirement for "glossary, and references" in every chapter has been incorporated throughout the task list. Key updates include:

1. Updated T017 to include Glossary and References in the chapter content template
2. Modified all chapter generation tasks (T018-T023) to ensure complete pedagogical structure including glossary and references
3. Updated T038, T039, T040 to ensure Urdu translation properly handles glossary and references sections
4. Updated T048 to maintain content accuracy including glossary and references during personalization
5. Updated T052-T054 to ensure multi-agent pipeline properly handles glossary and references
6. Updated T060, T063, T064 to ensure Refactor Agent maintains glossary and references sections
7. Updated T070 to include final review of glossary and references sections

All tasks now properly reflect the constitutional requirement for complete pedagogical structure in each chapter.

## OUTCOME

Successfully updated tasks.md to ensure all chapters include glossary and references sections as required by the project constitution. All 84 tasks have been reviewed and updated where necessary to maintain constitutional compliance.