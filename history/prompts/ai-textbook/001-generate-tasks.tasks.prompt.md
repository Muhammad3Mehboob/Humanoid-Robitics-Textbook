---
ID: 001
TITLE: Generate Tasks for Physical AI & Humanoid Robotics Textbook
STAGE: tasks
DATE_ISO: 2025-12-08
SURFACE: agent
MODEL: claude-sonnet-4-5-20250929
FEATURE: ai-textbook
BRANCH: 001-ai-textbook
USER: M Mehboob
COMMAND: /sp.tasks
LABELS: ["planning", "tasks", "ai-textbook"]
LINKS:
  SPEC: null
  TICKET: null
  ADR: null
  PR: null
FILES_YAML:
  - C:\Users\M Mehboob\AIBook\specs\ai-textbook\tasks.md
TESTS_YAML: []
PROMPT_TEXT: |-
  Purpose of Tasks

  The Tasks phase converts the Plan into a step-by-step execution checklist.
  Every task is clear, ordered, and directly contributes to building the textbook according to:

  Constitution

  Specify

  Clarify

  Plan

  Syllabus

  These tasks will be used by Claude to generate the full book in a controlled, predictable, repeatable workflow.

  Task Overview

  Book creation will follow 7 major task groups:

  Setup Tasks

  Module & Chapter File Creation Tasks

  Chapter Content Writing Tasks

  Reusable Intelligence Integration Tasks

  Authentication Integration Tasks

  Diagram & Example Generation Tasks

  Quality, Review, and Finalization Tasks

  Each group contains detailed sub-tasks listed below.

  1. Setup Tasks
  Task 1.1 — Initialize Book Structure

  Create Docusaurus project folder

  Set up sidebar configuration

  Define 6 modules in sidebar

  Prepare folder structure:

  /module-1/

  /module-2/

  /module-3/

  /module-4/

  /module-5/

  /module-6/

  Task 1.2 — Create Global Metadata

  Book title

  Book description

  Learning goals

  Version information

  License information

  Task 1.3 — Set Up Frontmatter Template

  Every chapter must include default frontmatter:

  title:
  description:
  requires_auth: false
  ri-skills:
  ri-tags:

  2. Module & Chapter File Creation Tasks
  Task 2.1 — Create 18 Chapter Files

  For each module:

  Make 3 chapter files

  Name them clearly (e.g., 01-physical-ai.md)

  Task 2.2 — Insert Chapter Template

  Insert chapter skeleton:

  Concept explanation section

  Roman Urdu key terms

  Diagram placeholder

  Real-world example

  Exercises (3 levels)

  Review questions

  Summary

  RI hooks

  Auth notes

  Task 2.3 — Validate File Structure

  Ensure:

  Correct ordering

  Correct folder placement

  Correct metadata

  No missing chapters

  3. Chapter Content Writing Tasks
  Task 3.1 — Write Concept Explanation

  Simple English

  Beginner-level tone

  Accurate robotics content

  Task 3.2 — Add Roman Urdu Key Terms

  Only 5–10 key terms per chapter

  Clear definitions

  Task 3.3 — Add Real-World Robotics Examples

  Examples must match:

  Syllabus

  Robotics domain

  Beginner understanding

  Task 3.4 — Add Exercises

  Three levels:

  Easy

  Medium

  Challenge

  Task 3.5 — Write Review Questions

  5–7 conceptual questions.

  Task 3.6 — Write Chapter Summary

  Short, clear, high-level recap.

  4. Reusable Intelligence Integration Tasks
  Task 4.1 — Add RI Hooks

  Every chapter must include:

  ri-skills

  ri-tags

  Concept reuse notes

  Task 4.2 — Add Sub-Agent Suggestions

  Where needed:

  Perception agent

  Motion agent

  Simulation agent

  VLA agent

  Task 4.3 — Add Reusable Templates

  Insert:

  Diagram generation prompts

  Summary generator patterns

  Exercise generator patterns

  Task 4.4 — Ensure RI Consistency Across Chapters

  Check:

  Names consistent

  Agents reusable

  Skills linked

  Metadata normalized

  5. Authentication Integration Tasks
  Task 5.1 — Add Auth Notes in Frontmatter

  Most chapters:
  requires_auth: false

  Capstone chapters (16–18):
  requires_auth: true

  Personalized chapter suggestions

  Profile-based reminders

  No real backend — only conceptual logic

  6. Diagram & Example Generation Tasks
  Task 6.1 — Create Diagram Descriptions

  Each chapter needs:

  1–2 diagram placeholders

  AI-generation-friendly labels

  Task 6.2 — Add Flowcharts / Robotics Pipelines

  Examples:

  ROS2 node communication

  VLA pipeline

  Digital twin pipeline

  Humanoid joints

  Task 6.3 — Add Realistic Scenarios

  Examples must be:

  Simple

  Practical

  Related to chapter topic

  7. Quality, Review & Finalization Tasks
  Task 7.1 — Internal Consistency Check

  Verify:

  Chapter flow

  Syllabus match

  No missing content

  No installation steps

  Task 7.2 — Beginner-Friendliness Check

  Confirm:

  Sentence simplicity

  Clear examples

  No complexity

  No jargon

  Task 7.3 — Technical Accuracy Check

  Check:

  ROS2 definitions

  Isaac concepts

  VLA flow

  Humanoid logic

  Task 7.4 — Final Review

  Ensure:

  Clean formatting

  Good pacing

  Mobile-friendly layout

  Chapters readable in 10–15 mins

  Task 7.5 — Approve for Implementation

  Once everything passes:

  Ready for /sp.implement

  Final Summary

  This /sp.tasks document provides every step Claude must execute to:

  Build 6 modules

  Write 18 chapters

  Ensure RI + authentication

  Maintain syllabus accuracy

  Produce a beginner-friendly AI-native robotics textbook

  Everything is validated and ready for the Implementation phase.
RESPONSE_TEXT: |
  I have successfully generated the `tasks.md` file at `C:\Users\M Mehboob\AIBook\specs\ai-textbook\tasks.md`.

  This file contains 29 detailed tasks, organized into 7 phases:
  1.  **Setup Tasks**: 5 tasks for initializing the Docusaurus project and global metadata.
  2.  **Module & Chapter File Creation Tasks**: 3 tasks for creating chapter files and inserting templates.
  3.  **Chapter Content Writing Tasks**: 6 tasks for populating the core content of each chapter.
  4.  **Reusable Intelligence Integration Tasks**: 4 tasks for integrating RI elements.
  5.  **Authentication Integration Tasks**: 3 tasks for conceptual authentication and personalization.
  6.  **Diagram & Example Generation Tasks**: 3 tasks for generating visual and scenario-based examples.
  7.  **Quality, Review & Finalization Tasks**: 5 tasks for ensuring quality and readiness.

  Each task is designed to be specific and actionable, including conceptual file paths for clarity. The dependencies and execution order are outlined to guide the implementation process.
OUTCOME: Tasks generated successfully
EVALUATION: The tasks.md file was generated according to the plan and the user's input.
