# Research: Physical AI & Humanoid Robotics Textbook

**Feature**: 002-ai-textbook
**Date**: 2025-12-11
**Status**: Completed

## Research Summary

This document captures all research findings needed to implement the Physical AI & Humanoid Robotics Textbook project, including technology decisions, best practices, and architectural patterns.

## 1. Docusaurus v3 Implementation Research

### Decision: Use Docusaurus v3 with Classic Template
- **Rationale**: Docusaurus is the recommended platform per the constitution, offers excellent documentation capabilities, and supports the required features (search, custom components, multilingual support)
- **Alternatives considered**:
  - Gatsby with MDX: More complex setup, less documentation-focused
  - Next.js with MDX: Requires more custom development for documentation features
  - GitBook: Less flexible for custom components and personalization features

### Technical Details:
- Docusaurus v3 with classic template provides sidebar navigation, search, and theming capabilities
- Built-in support for versioning and multi-instance sites
- Plugin ecosystem supports Mermaid diagrams, code blocks, and custom React components

## 2. AI Subagent Implementation Research

### Decision: Claude Code Subagents for Content Generation
- **Rationale**: Required by constitution, leverages AI for automated content generation following spec-driven development workflow
- **Alternatives considered**:
  - Traditional manual content creation: Would not meet AI-driven automation requirements
  - Different AI tools: Claude Code specifically mentioned in constitution and specifications

### Subagent Categories:
- chapter_generator: Creates complete chapters following the required structure
- image_generator: Generates diagrams and architecture charts
- chapter_refiner: Improves and refines existing content
- module_planner: Plans module structure and dependencies
- summarizer: Creates summaries and key takeaways

## 3. Authentication System Research

### Decision: Use better-auth with Neon Postgres
- **Rationale**: Better-auth is lightweight, supports OAuth providers, and integrates well with Next.js/Docusaurus. Neon Postgres is serverless and scales well for the project needs.
- **Alternatives considered**:
  - NextAuth.js: More complex setup, primarily for Next.js apps
  - Auth0/Firebase: More heavyweight, cost considerations for open-source project
  - Custom JWT solution: More development overhead, security considerations

## 4. Urdu Translation Implementation Research

### Decision: Client-side translation with internal LLM inference
- **Rationale**: Constitution specifies internal LLM inference with no external APIs for translation
- **Implementation approach**: Use browser-based translation models or integrate with Claude Code for translation
- **Alternatives considered**:
  - Google Translate API: Violates constraint of no external APIs
  - Manual translation: Would not meet automation requirements
  - Pre-translated content: Would not support dynamic content generation

## 5. Personalization Engine Research

### Decision: Context-based personalization with user profile storage
- **Rationale**: Personalization must adjust content based on user hardware, software experience, and skill level
- **Implementation**: Store user preferences and adjust content rendering based on profile data
- **Alternatives considered**:
  - Server-side personalization: Would require more complex backend infrastructure
  - Static content: Would not meet personalization requirements

## 6. RAG Chatbot Research (Future Implementation)

### Decision: FastAPI + Qdrant + Neon Postgres
- **Rationale**: As specified in constitution - FastAPI for backend, Qdrant for vector storage, Neon Postgres for metadata
- **Timing**: Implementation after textbook completion as specified in requirements
- **Features**: Textbook-only knowledge base, selected-text retrieval, source citations

## 7. Deployment Strategy Research

### Decision: GitHub Pages with Static Generation
- **Rationale**: Constitution requires GitHub Pages deployment, static generation ensures fast loading and good SEO
- **Implementation**: Docusaurus build process generates static site for GitHub Pages
- **Alternatives considered**:
  - Vercel/Netlify: Would not meet GitHub Pages requirement
  - Self-hosted: More complex infrastructure requirements

## 8. Content Structure and Organization

### Decision: 13-Week, 4-Module Structure
- **Rationale**: As specified in constitution and feature spec - clear progression from foundations to advanced topics
- **Module breakdown**:
  - Module 1: ROS 2 (Robot Nervous System)
  - Module 2: Gazebo + Unity (Digital Twin)
  - Module 3: NVIDIA Isaac (AI-Robot Brain)
  - Module 4: Vision-Language-Action + Capstone
- **Chapter structure**: Objectives, theory, practical labs, example code, diagrams, assignments, summary

## 9. MCP Server Integration Research

### Decision: GitHub MCP + Context-7 MCP for Automation
- **Rationale**: Required by constitution for all file operations and context storage
- **Implementation**: Use MCP servers for automated file creation, updates, and context management
- **Benefits**: Enables spec-driven development workflow with automated content generation

## 10. Performance and Scalability Considerations

### Decision: Static-first approach with dynamic features
- **Rationale**: Static content for textbook provides best performance and scalability
- **Performance targets**: <30 second initial load, <200ms p95 for content delivery
- **Scalability**: Static hosting on GitHub Pages can handle 1000+ concurrent users for textbook content
- **Dynamic features**: Authentication and personalization handled by separate backend services