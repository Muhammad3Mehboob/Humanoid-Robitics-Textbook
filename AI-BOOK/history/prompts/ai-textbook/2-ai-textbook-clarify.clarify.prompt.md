---
id: 2
title: "AI Textbook Clarify"
stage: clarify
date_iso: "2025-12-12"
surface: "agent"
model: "Claude Sonnet 4.5"
feature: "ai-textbook"
branch: "001-ai-textbook"
user: "M Mehboob"
command: "/sp.clarify"
labels: ["clarify", "textbook", "docusaurus", "ai-education"]
links:
  spec: "specs/001-ai-textbook/spec.md"
  ticket: null
  adr: null
  pr: null
files_yaml:
  - "specs/001-ai-textbook/spec.md"
tests_yaml: []
---

# AI Textbook Clarify

## PROMPT_TEXT

/sp.clarify

Below are all clarifications needed to remove ambiguity and finalize the specification.

1. GitHub Repository Naming
   - Repository name will be: `ai-native-physical-ai-textbook`

2. Docusaurus Book Structure
   - Root directory: `/docs`
   - Modules:
       /module-0-intro
       /module-1-ros2
       /module-2-simulation
       /module-3-isaac
       /module-4-vla
       /module-5-humanoid
   - Each week folder named:
       week-01, week-02, ..., week-13
   - Each chapter file name:
       `chapter-<number>-<slug>.md`
   - Every chapter follows this exact structure:
       - Learning Objectives
       - Theory
       - Examples
       - Code Samples
       - Hands-on Lab
       - Assignments
       - Quiz (5 MCQs)

3. Chapter Writing Style
   - English must be clear, simple, student-friendly.
   - Technical explanations must be correct for robotics, AI, ROS 2, Gazebo, Unity, Isaac Sim, VLA, CV, RL.
   - No poetic Urdu. Translation must be:
     "Simple, direct, accurate, student-level Urdu."

4. Urdu Translation Rules
   - Use neutral Urdu (not too formal, not too slang).
   - Avoid regional phrases.
   - Technical terms remain in English unless easily translated.
   - Keep formatting 100% same as original chapter.

5. Personalization Rules
   - User selects their background at signup:
       - Beginner (no robotics experience)
       - Intermediate (some coding/ROS knowledge)
       - Advanced (robotics practitioner)
   - Personalization agent will modify:
       - Examples difficulty
       - Lab complexity
       - Additional learning notes
   - Output must stay inside the same chapter file; not new files.

6. Authentication System
   - Backend: FastAPI
   - Auth library: better-auth
   - Storage:
       - Users table → Neon Postgres
       - Preferences table → personalization + language
   - JWT-based authentication
   - Docusaurus frontend integrates login/signup via React components in `/src/components/auth/`.

7. UI Button Placement
   - `Translate to Urdu` button → top-right corner of every chapter page.
   - `Personalize Chapter` button → next to Translate button.
   - Both buttons trigger backend API calls.

8. Multi-Agent System (Claude Code)
   Subagents:
   - Book Structure Agent → builds folder layout
   - Chapter Writer Agent → generates content
   - Refactor Agent → cleans formatting
   - Urdu Translation Agent → translates chapters
   - Personalization Agent → rewrites chapter based on profile
   - Repo Automation Agent → commits/pushes changes to GitHub

9. RAG Chatbot Integration (Later Phase)
   - Prepare folder `/rag-base` with:
       - `/embeddings`
       - `/processed-chapters`
   - Placeholder FastAPI routes:
       - `/embed`
       - `/chat`
   - Vector DB: Qdrant Cloud
   - Will embed:
       - Chapter content
       - User-selected text

10. Build & Deployment
    - Docusaurus deployed on GitHub Pages
    - CI: GitHub Actions workflow file will:
        - Install deps
        - Build
        - Deploy
    - FastAPI backend deployed separately (e.g., Railway or Render)
    - Must include instructions for users in README

11. Capstone Humanoid Project Requirements
    - 1 full humanoid control pipeline
    - Includes:
        - Simulation
        - ROS 2 nodes
        - Vision model
        - Motion planning
        - Hardware notes (if available)
    - Provided as final Week 13 project.

12. Formatting Rules
    - No AI hallucination allowed
    - All code must be runnable
    - All chapters must have consistent headings
    - Images placed inside `/static/img/`
    - Use Markdown tables ONLY when needed

13. Output Consistency
    - All agents must use the constitution's constraints
    - All generated content must be deterministic and aligned with weekly objectives

14. Unknowns Resolved
    - Chatbot → not implemented now, only structure
    - All file/folder naming conventions finalized
    - Urdu style finalized
    - Auth fields finalized
    - Personalization logic finalized

## RESPONSE_TEXT

Successfully updated the feature specification with comprehensive clarifications covering all major aspects of the AI-Native Docusaurus Textbook project. Added a Clarifications section with 10 key decisions including repository naming, book structure, chapter format, Urdu translation rules, personalization levels, UI button placement, authentication system, multi-agent architecture, RAG infrastructure, and deployment approach. Updated functional requirements to reflect these clarifications with 8 new requirements (FR-013 through FR-020) that make the specification more precise and actionable for implementation planning.

## OUTCOME

Successfully completed clarification phase with all ambiguities resolved. The specification now includes detailed structural requirements, technical architecture decisions, and implementation guidelines. Ready to proceed to the planning phase.