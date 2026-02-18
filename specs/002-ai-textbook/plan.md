# Implementation Plan: Physical AI & Humanoid Robotics Textbook

**Branch**: `002-ai-textbook` | **Date**: 2025-12-11 | **Spec**: ../AIBook/specs/002-ai-textbook/spec.md
**Input**: Feature specification from `/specs/[###-feature-name]/spec.md`

**Note**: This template is filled in by the `/sp.plan` command. See `.specify/templates/commands/plan.md` for the execution workflow.

## Summary

Create a Docusaurus-based textbook for Physical AI & Humanoid Robotics with 13 weeks of content organized into 4 modules. The system will include AI-driven content generation using Claude Code subagents, user authentication with personalization features, Urdu translation capabilities, and a future RAG chatbot. The implementation follows the Spec-Kit Plus workflow with MCP server integration for automated file operations.

## Technical Context

**Language/Version**: Node.js 20+, TypeScript, Python 3.11 (for FastAPI backend later)
**Primary Dependencies**: Docusaurus v3, better-auth, Claude Code, GitHub MCP, Context-7 MCP
**Storage**: GitHub Pages (static), Neon Postgres (for user profiles later), local file system (for content)
**Testing**: Jest for JavaScript/TypeScript, pytest for Python (later)
**Target Platform**: Web browser (GitHub Pages), Node.js server environment
**Project Type**: Web application with static content generation
**Performance Goals**: Fast page loads (< 3 seconds initial), support 1000 concurrent users for static content
**Constraints**: <200ms p95 for static content delivery, <100MB memory for build process, offline-capable textbook content
**Scale/Scope**: 13 weeks of content, 4 modules, 10k+ students potentially, 50+ chapters

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- **Spec-Driven Development (SDD) First**: ✅ All development follows the Spec-Kit Plus workflow: /sp.constitution → /sp.specify → /sp.clarify → /sp.plan → /sp.tasks → /sp.implement. Every feature starts with a detailed specification before any implementation. No manual file creation unless explicitly allowed by Spec-Kit Plus. Implementation plan follows the required workflow.
- **Technical Accuracy & No Hallucinations**: ✅ All factual claims must be technically correct with zero hallucinations allowed. Robotics definitions follow ROS 2, Isaac, Gazebo official conventions. All code samples will be runnable and verified. Content will maintain Flesch-Kincaid Grade 11-14 clarity level. Data model enforces content validation.
- **Modular & Extensible Architecture**: ✅ Content is organized in 4 mandatory modules: Module 1 — ROS 2 (Robot Nervous System), Module 2 — Gazebo + Unity (Digital Twin), Module 3 — NVIDIA Isaac (AI-Robot Brain), Module 4 — Vision-Language-Action + Capstone. Each chapter follows consistent structure with learning objectives, concept explanation, tutorials, code samples, diagrams, summary, quiz questions, and practical exercises.
- **AI-Driven Automation**: ✅ Leverages Claude Code subagents for automation: Chapter generator, Image/diagram generator, ROS/Gazebo code generator, Isaac Sim configuration generator, Assessment generator. Skills will be created for Urdu translation, personalization, summaries, code fixing, and Q&A conversion from selected text.
- **Docusaurus Standards & UX**: ✅ Uses Docusaurus as primary publishing platform with clean academic theme, module-level navigation, code blocks with copy button, bilingual support (English + Urdu toggle), search functionality, Mermaid diagrams, and custom React components. Structure follows /docs/ for core textbook, /static/img/ for diagrams, and organized sidebars by modules/weeks.
- **MCP Server Integration**: ✅ All file operations will use GitHub MCP server for file I/O and automation. Context-7 MCP server will be used for Docusaurus scaffolding and latest documentation. Prioritizing MCP tools and CLI commands for all information gathering and task execution over internal knowledge.

## Project Structure

### Documentation (this feature)

```text
specs/002-ai-textbook/
├── plan.md              # This file (/sp.plan command output)
├── research.md          # Phase 0 output (/sp.plan command)
├── data-model.md        # Phase 1 output (/sp.plan command)
├── quickstart.md        # Phase 1 output (/sp.plan command)
├── contracts/           # Phase 1 output (/sp.plan command)
└── tasks.md             # Phase 2 output (/sp.tasks command - NOT created by /sp.plan)
```

### Source Code (repository root)

```text
docs/
├── week-01/
├── week-02/
├── week-03/
├── week-04/
├── week-05/
├── week-06/
├── week-07/
├── week-08/
├── week-09/
├── week-10/
├── week-11/
├── week-12/
├── week-13/
├── module-1-ros2/
├── module-2-gazebo-unity/
├── module-3-nvidia-isaac/
├── module-4-vision-language-action/
└── capstone/

src/
├── components/
│   ├── PersonalizeButton/
│   ├── UrduTranslationButton/
│   ├── ChapterStructure/
│   └── CustomDocusaurusComponents/
├── pages/
├── css/
└── theme/

static/
├── img/
│   ├── diagrams/
│   ├── architecture/
│   └── robotics/
├── files/
└── assets/

backend/  # For auth and personalization (later)
├── src/
│   ├── models/
│   ├── services/
│   └── api/
└── tests/

package.json
docusaurus.config.js
sidebars.js
.babelrc
tsconfig.json
```

**Structure Decision**: Web application with static content generation approach. Docusaurus handles the static textbook content in /docs/, with custom React components in /src/components/ for personalization and translation features. Backend services will be added later for user authentication and personalization storage.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**