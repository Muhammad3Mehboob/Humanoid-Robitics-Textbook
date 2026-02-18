---
id: 3
title: "AI Textbook Plan"
stage: plan
date_iso: "2025-12-12"
surface: "agent"
model: "Claude Sonnet 4.5"
feature: "ai-textbook"
branch: "001-ai-textbook"
user: "M Mehboob"
command: "/sp.plan"
labels: ["plan", "textbook", "docusaurus", "ai-education"]
links:
  spec: "specs/001-ai-textbook/spec.md"
  ticket: null
  adr: null
  pr: null
files_yaml:
  - "specs/001-ai-textbook/plan.md"
  - "specs/001-ai-textbook/research.md"
  - "specs/001-ai-textbook/data-model.md"
  - "specs/001-ai-textbook/quickstart.md"
  - "specs/001-ai-textbook/contracts/api-contracts.md"
tests_yaml: []
---

# AI Textbook Plan

## PROMPT_TEXT

/sp.plan

Phase 1 — Repository + Docusaurus Foundation
1. Create GitHub repo: `ai-native-physical-ai-textbook`
2. Initialize Docusaurus using classic template
3. Generate folder structure:
   /docs
     /module-0-intro
     /module-1-ros2
     /module-2-simulation
     /module-3-isaac
     /module-4-vla
     /module-5-humanoid
   /static/img
   /rag-base
4. Configure sidebar.js and docusaurus.config.js
5. Add GitHub Pages deployment workflow

Deliverable: Clean repo + running Docusaurus skeleton.

---

Phase 2 — Chapter Generation (Core Book)
1. For each week (01–13):
   - Create week folder
   - Create chapters with naming convention:
     chapter-01-<slug>.md
     chapter-02-<slug>.md
2. Use Chapter Writer Subagent to generate:
   - Learning Objectives
   - Theory
   - Examples
   - Code Samples
   - Hands-on Lab
   - Assignments
   - Quiz (5 MCQs)
3. Refactor Agent ensures formatting consistency

Deliverable: Fully generated 13-week textbook following Physical AI + Humanoid Robotics curriculum.

---

Phase 3 — Humanoid + Capstone Build
1. Generate Humanoid Robotics module (Weeks 11–12)
2. Create Week 13 full capstone:
   - Vision-language model
   - Control pipeline
   - ROS2 nodes
   - Motion planning
   - Simulation steps
3. Add diagrams + images placeholders
4. Refactor Agent for uniform formatting

Deliverable: Final high-quality humanoid robotics capstone.

---

Phase 4 — Personalization System
1. Implement backend endpoints:
   - /api/auth/signup
   - /api/auth/login
   - /api/user/preferences
2. Store:
   - user background (Beginner / Intermediate / Advanced)
   - language preference (EN/UR)
3. Personalization Agent:
   - Adjust examples
   - Modify labs
   - Add hints for beginners
4. Add "Personalize Chapter" button to Docusaurus UI

Deliverable: Fully working personalization pipeline with backend + UI.

---

Phase 5 — Urdu Translation System
1. Add translation endpoint:
   - /api/translate/urdu
2. Urdu Translation Subagent:
   - Translate content maintaining structure
3. Add "Translate to Urdu" button in UI
4. Backend returns translated markdown, frontend swaps content in page

Deliverable: 1-click Urdu translation system integrated into all chapters.

---

Phase 6 — Multi-Agent Intelligence Layer
1. Define subagents:
   - Book Structure Agent
   - Chapter Writer Agent
   - Refactor Agent
   - Urdu Translation Agent
   - Personalization Agent
   - Repo Automation Agent
2. Create reusable command templates:
   - generate_chapter()
   - translate_chapter()
   - personalize_chapter()
3. Save agents for future book expansions

Deliverable: AI Reusable Intelligence framework (bonus 50 points).

---

Phase 7 — RAG Chatbot Preparation (Structure only)
1. Create `/rag-base/embeddings` and `/rag-base/processed-chapters`
2. Add placeholder FastAPI endpoints:
   - /embed
   - /chat
3. Add Qdrant vector schema in repo
4. Add instructions for future embedding pipeline

Deliverable: RAG-ready folder + API structure (no chatbot yet).

---

Phase 8 — Deployment + Testing
1. Run Docusaurus locally and fix errors
2. Deploy to GitHub Pages
3. Deploy FastAPI backend (Railway/Render)
4. Connect frontend → backend API
5. Add screenshots + demo instructions to README
6. Run entire workflow:
   - Generate chapter
   - Personalize chapter
   - Translate to Urdu
   - Push to GitHub

Deliverable: Fully functional AI-Native Textbook deployed live.

---

Phase 9 — Submission Package
1. Record 90-second demo:
   - Book live preview
   - Auth + personalization
   - Urdu translation
   - Chapter generation pipeline
2. Prepare submission text
3. Add WhatsApp number
4. Publish link + GitHub repo

Deliverable: Complete hackathon submission package.

---

Completion Criteria:
✔ Docusaurus book fully built
✔ 13 weeks + 4 modules + capstone
✔ Auth integrated
✔ Urdu translation integrated
✔ Personalization integrated
✔ Repo clean and deployed
✔ Multi-agent automation working
✔ RAG structure prepared
✔ Submission package ready

## RESPONSE_TEXT

Successfully completed the planning phase for the AI-Native Docusaurus Textbook project. Created comprehensive documentation including:
- Implementation plan with architecture and project structure
- Research document resolving all technical unknowns and technology decisions
- Data model with entity definitions and relationships
- API contracts for all backend services
- Quickstart guide for development setup
- Updated constitution check showing all principles addressed

The plan addresses all 9 phases of development with clear deliverables and technical specifications. All constitution principles have been validated and resolved through the research and design work.

## OUTCOME

Successfully completed planning phase with all required documentation generated. The project is ready to proceed to task generation and implementation with a solid architectural foundation and clear technical direction.