# Quickstart Guide: Physical AI & Humanoid Robotics Textbook

**Feature**: 002-ai-textbook
**Date**: 2025-12-11
**Status**: Draft

## Overview

This guide provides a quick setup and development workflow for the Physical AI & Humanoid Robotics Textbook project. The project uses Docusaurus as the primary publishing platform with AI-driven content generation through Claude Code subagents.

## Prerequisites

Before starting development, ensure you have the following installed:

- **Node.js**: Version 20 or higher
- **npm or yarn**: Package manager (npm comes with Node.js)
- **Git**: Version control system
- **GitHub CLI**: For repository management (optional but recommended)
- **Claude Code**: For AI-driven development assistance
- **PowerShell or Bash**: Command-line interface

## Repository Setup

1. **Clone the repository** (if not already done):
   ```bash
   git clone <repository-url>
   cd <repository-name>
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Verify the installation**:
   ```bash
   npm run start
   ```
   This should start the Docusaurus development server and open the textbook in your browser.

## Development Workflow

### 1. Content Creation with Claude Code Subagents

The project uses AI subagents for automated content generation:

- **Chapter Generator**: Creates complete chapters following the required structure
- **Image/Diagram Generator**: Generates diagrams and architecture charts
- **Chapter Refiner**: Improves and refines existing content
- **Module Planner**: Plans module structure and dependencies
- **Summarizer**: Creates summaries and key takeaways

**To generate a new chapter**:
1. Run `/sp.plan` to define the chapter structure
2. Run `/sp.tasks` to generate chapter-specific tasks
3. Use Claude Code subagents to draft the content
4. Run `/sp.implement` to produce the final chapter
5. MCP writes the chapter to `/docs/week-X/`

### 2. Adding New Content

**For a new chapter**:
1. Create a new markdown file in the appropriate week directory: `docs/week-XX/new-chapter.md`
2. Follow the standard chapter template with required sections:
   - Learning Objectives
   - Theory
   - Practical Labs
   - Example Code
   - Diagrams
   - Assignments
   - Summary
3. Add the new chapter to `sidebars.js` to make it navigable

**For a new module**:
1. Create module directory: `docs/module-X-module-name/`
2. Add module content following the same structure
3. Update `sidebars.js` with the new module

### 3. Using Personalization Features

The textbook includes a "Personalize for Me" button that adjusts content based on user profile:

1. The feature reads user's hardware specs, software experience, and robotics background
2. Content is dynamically adjusted based on these preferences
3. Personalized versions are cached for performance

### 4. Urdu Translation

Each chapter includes a "Translate to Urdu" button:

1. Click the button to translate the current chapter
2. Content is processed through internal LLM inference
3. Translation is rendered inline or via toggle

## Running the Development Server

```bash
# Start the development server
npm run start

# Build the static site
npm run build

# Serve the built site locally for testing
npm run serve

# Run the development server on a specific port
npm run start -- --port 8080
```

## Configuration Files

### docusaurus.config.js
Main configuration file containing:
- Site metadata (title, description, favicon)
- Theme configuration
- Plugin settings
- Navigation bar items

### sidebars.js
Defines the navigation structure for the textbook:
- Module organization
- Week-based chapter structure
- Capstone project placement

### package.json
Contains:
- Dependencies (Docusaurus, plugins, utilities)
- Scripts for development and deployment
- Project metadata

## Deployment

The textbook is deployed to GitHub Pages:

1. **Build the site**:
   ```bash
   npm run build
   ```

2. **Deploy to GitHub Pages** (automated via GitHub Actions):
   ```bash
   git add .
   git commit -m "Deploy textbook updates"
   git push origin main
   ```

The site will be automatically deployed to `https://<username>.github.io/<repository>`

## Spec-Kit Plus Workflow

This project follows the Spec-Kit Plus workflow:

1. **/sp.constitution**: Project principles and governance
2. **/sp.specify**: Detailed feature specifications
3. **/sp.plan**: Implementation plans
4. **/sp.tasks**: Actionable task lists
5. **/sp.implement**: Claude Code executes tasks

## Troubleshooting

### Common Issues

**Issue**: Development server doesn't start
**Solution**: Check Node.js version (must be 20+), run `npm install` again

**Issue**: New content doesn't appear in navigation
**Solution**: Ensure the content is added to `sidebars.js`

**Issue**: Images or diagrams don't load
**Solution**: Place images in `static/img/` and reference with `/img/` path

### Development Tips

- Always run `/sp.plan` before implementing new features
- Use Claude Code for complex content generation
- Follow the 4-module, 13-week structure consistently
- Maintain Flesch-Kincaid Grade 11-14 readability level
- Test personalization and translation features on new content

## Next Steps

1. Review the [full documentation](./plan.md) for detailed implementation plans
2. Explore the [data models](./data-model.md) for understanding the system structure
3. Check the [research findings](./research.md) for technical decisions
4. Begin with `/sp.tasks` to get actionable items for your next steps