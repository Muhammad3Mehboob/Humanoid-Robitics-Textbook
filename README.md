# Physical AI & Humanoid Robotics Textbook

An AI-Native educational resource for learning Physical AI and Humanoid Robotics, built with Docusaurus and powered by Claude Code for automated content generation.

## Overview

This 13-week course is organized into 4 core modules covering:
- Module 1: ROS 2 (Robot Nervous System)
- Module 2: Gazebo + Unity (Digital Twin)
- Module 3: NVIDIA Isaac (AI-Robot Brain)
- Module 4: Vision-Language-Action + Capstone

## Features

- **AI-Generated Content**: Chapters, diagrams, and assessments created with Claude Code
- **Interactive Learning**: Personalization based on user background and skill level
- **Bilingual Support**: Content available in English and Urdu
- **Hands-on Labs**: Practical exercises for each concept
- **Modular Structure**: Organized by weeks and modules for progressive learning

## Prerequisites

- Node.js 20+
- npm or yarn
- Git

## Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/M-Mehboob/AIBook.git
   ```

2. Install dependencies:
   ```bash
   cd AIBook
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser to see the textbook.

## Development

This project uses the Spec-Kit Plus workflow:
- `/sp.constitution` → Project principles
- `/sp.specify` → Feature specifications
- `/sp.plan` → Implementation plans
- `/sp.tasks` → Actionable task lists
- `/sp.implement` → Claude Code executes tasks

## Project Structure

```
AIBook/
├── docs/                 # Textbook content organized by weeks and modules
├── src/                  # Custom React components and styling
├── static/               # Static assets like images and diagrams
├── backend/              # Auth and personalization services (future)
├── spec/                 # Spec-Kit Plus artifacts
└── docusaurus.config.js  # Site configuration
```

## Contributing

This textbook is generated using AI-assisted workflows. To contribute:
1. Fork the repository
2. Create a feature branch
3. Make your changes following the Spec-Kit Plus workflow
4. Submit a pull request

## Deployment

The site is automatically deployed to GitHub Pages via GitHub Actions when changes are pushed to the main branch.

## License

This textbook is open source and available under the [MIT License](LICENSE).