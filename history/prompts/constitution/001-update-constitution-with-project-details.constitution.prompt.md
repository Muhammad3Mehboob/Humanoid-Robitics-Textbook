---
id: 001
title: Update Constitution with Project Details
stage: constitution
date: 2025-12-07
surface: agent
model: claude-sonnet-4-5-20250929
feature: none
branch: master
user: user
command: /sp.constitution
labels: ["constitution", "project-setup"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - .specify/memory/constitution.md
tests:
---

## Prompt

```text
Project Title:
Physical AI & Humanoid Robotics — AI-Native Textbook

Purpose

A beginner-friendly but technically correct textbook that teaches students the foundations of Physical AI, humanoid robotics, ROS2, Gazebo simulation, Unity HRI, NVIDIA Isaac robotics, VLA (Vision-Language-Action) robots, and a complete end-to-end humanoid build workflow.

Scope

Book will cover 6 modules as defined in the official syllabus:

Physical AI Foundations

ROS2 – Robot Nervous System

Digital Twin Simulation (Gazebo + Unity)

NVIDIA Isaac Robotics

VLA Robots (Vision-Language-Action)

Capstone: Build Your Own Humanoid

robotics theory added.

Core Principles

Clarity: Simple English + Roman Urdu support for all definitions.

Beginner Friendly: No prior robotics experience required.

Technical Accuracy: All ROS2, Gazebo, Isaac, and VLA concepts correct.

Step-by-Step Teaching: Each chapter builds on previous concepts.

AI-Native Book: Uses diagrams, simplified flows, and examples.

No Installation Required: Book teaches concepts, not system setup.

Reusable Intelligence:
Design the book so key actions are implemented as reusable AI skills (Claude Subagents / agent skills). Examples: chapter-summary, exercise-generator, translate-roman-urdu, personalize-learning-path, code-explainer, quiz-scoring. Each chapter will include metadata that maps to one or more reusable skills for later automation and reuse across chapters and projects.

Authentication & Personalization:
Include authentication hooks (Better-Auth or equivalent) and a signup flow that captures three background fields: software experience, hardware experience, preferred learning pace. Authentication enables personalization features: tailored chapter sequencing, optional full Urdu translation, and enabling/disabling advanced examples per user profile. Placeholders and API hooks must be present in the book scaffold.

Standards

Each chapter must include:

Clear English explanation

Roman Urdu translation (only for key concepts)

Diagrams (AI-generated)

Real-world robotics example

Exercises (simple → medium → challenge)

Review questions

Book Format:

Built with Docusaurus

Mobile-friendly layout

Sidebar chapter navigation

GitHub Pages deployment

Constraints

Modules: 6 (fixed, syllabus-defined)

Chapters: 18 (fixed, syllabus-defined)

No out-of-syllabus advanced math

No coding-heavy tasks (only conceptual explanation allowed)

Only Python examples where necessary

Textbook must be understandable in 10–15 minutes per chapter

Success Criteria

Student understands Physical AI, sensors, and robot perception

Student understands ROS2 flow (nodes → topics → services → URDF)

Student understands simulation pipeline (Gazebo + Unity)

Student understands Isaac Sim + Isaac ROS concepts

Student understands VLA concept and voice-to-action pipeline

Student can conceptually assemble a simulated humanoid robot

Judges can read the book and understand everything clearly

Book looks clean, structured, and professional

English + Roman Urdu explanations help beginners learn faster

Reusable Intelligence: Reusable skill manifests exist (e.g., ai-skills/manifest.json) and each chapter includes reusable_skills frontmatter entries.

Authentication: Signup/signin pages and client hooks exist in the repo scaffold with fields for personalization; chapter frontmatter supports requires_auth and personalize_options.
```

## Response snapshot

The project constitution has been updated to version 1.0.0. This is a MAJOR version bump due to the initial population of the constitution with detailed project scope, principles, standards, constraints, and success criteria.

The following templates require manual review and updates to ensure consistency with the new constitution:
- .specify/templates/plan-template.md
- .specify/templates/spec-template.md
- .specify/templates/tasks-template.md
- .specify/templates/commands/*.md

Please update the `RATIFICATION_DATE` in the constitution file, as it is currently marked as `TODO(RATIFICATION_DATE)`.

Suggested commit message:
`docs: amend constitution to v1.0.0 (initial population with project details)`

## Outcome

- ✅ Impact: Constitution successfully updated.
- 🧪 Tests: N/A
- 📁 Files: .specify/memory/constitution.md updated.
- 🔁 Next prompts: User will likely review the updated constitution.
- 🧠 Reflection: Successfully updated the constitution based on user input, handling multiple principles and adding new sections. Noted templates for consistency updates and a TODO for ratification date.

## Evaluation notes (flywheel)

- Failure modes observed: Script .specify/scripts/bash/create-phr.sh not found.
- Graders run and results (PASS/FAIL): N/A
- Prompt variant (if applicable): N/A
- Next experiment: Investigate the availability or correct path of `create-phr.sh`.
