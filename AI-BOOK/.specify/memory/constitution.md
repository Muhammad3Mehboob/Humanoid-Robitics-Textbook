<!--
SYNC IMPACT REPORT
Version change: 0.1.0 → 1.0.0 (Initial constitution for AI-Native Textbook project)
List of modified principles:
- PROJECT_NAME: AI-Native Textbook for Teaching Physical AI & Humanoid Robotics
- PRINCIPLE_1_NAME: Accuracy-First → All robotics, ROS 2, Gazebo, NVIDIA Isaac, and VLA content must be technically correct and consistent with official documentation
- PRINCIPLE_2_NAME: Clarity for Undergraduates → Content must be written for undergraduate-level learners of AI, Robotics, and Computer Science
- PRINCIPLE_3_NAME: Structured Curriculum → Content must follow the 4-module + 13-week structure defined in the course outline
- PRINCIPLE_4_NAME: Pedagogical Excellence → Every chapter must include learning objectives, theory, code examples, labs, assignments, quizzes, and diagrams
- PRINCIPLE_5_NAME: AI-Native Development → All chapters must be generated, refined, and maintained using the Spec-Kit Plus workflow
- PRINCIPLE_6_NAME: Multi-Agent Collaboration → Claude Code and Spec-Kit Plus must be used as the primary development process
Added sections: Technical Standards, Quality Requirements
Removed sections: None (replaced template placeholders with specific content)
Templates requiring updates:
- ✅ .specify/templates/plan-template.md - Constitution Check section should consider new principles
- ✅ .specify/templates/spec-template.md - Requirements should align with new principles
- ✅ .specify/templates/tasks-template.md - Tasks should reflect new principles
- ⚠️ No command files found to update
- ⚠️ No runtime docs found to update
Follow-up TODOs: None
-->
# AI-Native Textbook for Teaching Physical AI & Humanoid Robotics Constitution

## Core Principles

### Accuracy-First
All robotics, ROS 2, Gazebo, NVIDIA Isaac, and VLA content must be technically correct and consistent with official documentation. This principle ensures that all textbook content maintains the highest technical standards and aligns with established frameworks and best practices.

### Clarity for Undergraduates
Content must be written for undergraduate-level learners of AI, Robotics, and Computer Science. All explanations, examples, and concepts must be accessible to students with foundational programming and mathematics knowledge.

### Structured Curriculum
Content must follow the 4-module + 13-week structure defined in the course outline. This ensures comprehensive coverage of Physical AI, ROS 2 fundamentals, Gazebo simulation, NVIDIA Isaac platform, and Vision-Language-Action systems across the academic term.

### Pedagogical Excellence
Every chapter must include learning objectives, theory, code examples, labs, assignments, quizzes, and diagrams. This comprehensive structure ensures effective learning and assessment at every stage of the curriculum.

### AI-Native Development
All chapters must be generated, refined, and maintained using the Spec-Kit Plus workflow (constitution → specify → clarify → plan → tasks → implement). This ensures consistent, automated, and scalable textbook development.

### Multi-Agent Collaboration
Claude Code and Spec-Kit Plus must be used as the primary development process. This leverages AI-native tools for efficient and high-quality content creation and maintenance.

## Technical Standards

Framework: Docusaurus v3+ with context-7 MCP server integration for latest template. Format: All chapters in Markdown/MDX with proper Docusaurus structure (docs/, sidebar.js/, static/). Deployment: GitHub Pages with MCP-driven automation. Coding Standards: ROS 2 (Humble/Iron), Python rclpy, Gazebo Garden+, Unity HDRP, Isaac Sim 4.x. All technical content must be validated through Claude Code or container validation.

## Quality Requirements

No plagiarism; all writing must be original. Technical depth must match professional robotics material. Clarity must match university-level textbooks. Each chapter must include learning objectives, theory, code examples, practical labs, assignments, quizzes, glossary, and references. Content must follow the official 13-week course structure precisely with no hallucinated APIs, ROS topics, Isaac methods, or robotics principles. All chapters must compile successfully in Docusaurus.

## Governance

All development must comply with this constitution. All textbook content must follow the Spec-Kit Plus workflow (constitution → specify → clarify → plan → tasks → implement). Changes to core principles require explicit documentation of rationale and impact assessment. Quality gates include Docusaurus compilation validation, technical accuracy verification, and pedagogical effectiveness review. All code examples must be tested through Claude Code or container validation before integration.

**Version**: 1.0.0 | **Ratified**: 2025-12-12 | **Last Amended**: 2025-12-12
