# Quickstart Guide: AI-Native Physical AI & Humanoid Robotics Textbook

**Branch**: `001-ai-textbook` | **Date**: 2025-12-10 | **Spec**: C:\Users\M Mehboob\AIBook\specs\1-ai-robotics-textbook\spec.md

## Phase 1: Design & Contracts

### 1. Project Setup

1.  **Clone the Repository**:
    ```bash
    git clone [repository-url]
    cd AIBook
    ```

2.  **Install Dependencies**:
    The project is based on Docusaurus. Navigate to the Docusaurus project root and install dependencies.
    ```bash
    # Assuming Docusaurus project is at the root
    npm install
    # or yarn install
    ```

3.  **Start Development Server**:
    ```bash
    npm start
    # or yarn start
    ```
    This will open a new browser window with the development server running.

### 2. Core Content Structure

The textbook content will primarily reside in Markdown files within the `docs/` directory, organized by modules and chapters.

```
docs/
├── intro.md
├── module-1/
│   ├── _category_.json
│   ├── chapter-1.md
│   ├── chapter-2.md
│   └── chapter-3.md
├── module-2/
│   ├── _category_.json
│   ├── chapter-1.md
│   └── ...
└── module6/
    └── ...
```

Each chapter Markdown file will utilize frontmatter for metadata, including `title`, `description`, and custom fields like `requires_auth` and `ri-tags`.

### 3. Key Entities and Data Model

Refer to `specs/1-ai-robotics-textbook/data-model.md` for a detailed definition of core entities like `Module`, `Chapter`, `Concept`, `Diagram`, `Exercise`, `RISkill`, `AuthenticationHook`, and `UserProfile`.

### 4. API Contracts

Conceptual client-side API contracts are defined in `specs/1-ai-robotics-textbook/contracts/interfaces.md`. These interfaces will guide the development of React components and ensure consistency in data structures for authentication and personalization.

### 5. Development Workflow

1.  **Feature Branching**: Create a new branch for each feature or task.
    ```bash
    git checkout -b feature/my-new-feature
    ```
2.  **Implement Content**: Develop content, components, or styles as required.
3.  **Testing**: Run Docusaurus local development server to test changes.
4.  **Commit**: Commit changes with clear, descriptive messages.
5.  **Pull Request**: Create a pull request to the main branch for review.

### 6. Personalization & Authentication (Conceptual)

The textbook aims for conceptual personalization based on user authentication. This will involve:
*   Integrating an external authentication provider.
*   "Swizzling" the Docusaurus `Root` component to inject an authentication context.
*   Using custom React components to conditionally render content based on user authentication status and profile attributes.

Further details are in `specs/1-ai-robotics-textbook/research.md`.

### 7. Reusable Intelligence Implementation

The Reusable Intelligence framework will be implemented with:
*   A skill manifest at `ai-skills/manifest.json` defining available skills
*   Reusable React components in `src/components/ri-skills/` for skill execution
*   A skill registry in `src/utils/ri-skill-registry.js` for skill management
*   Integration via MDX components in chapter files using parameters from frontmatter

### 8. AI Diagram Generation Process

AI-generated diagrams will be created through:
*   Standardized prompt templates in `ai-skills/diagram-prompts/`
*   A generation script at `scripts/generate-diagrams.js` for batch processing
*   Generated images stored in `static/img/diagrams/` with naming convention: `{module}-{chapter}-{concept}-{sequence}.png`

---

### 9. Initial Project Structure Setup

To initialize the Docusaurus project with the required structure:

```bash
# Navigate to your project directory
cd /path/to/AIBook

# Create the Docusaurus project (if not already created)
npx create-docusaurus@latest . classic

# Install additional dependencies for authentication and RI features
npm install react-hook-form @hookform/resolvers # For form handling in auth
npm install @docusaurus/module-type-aliases # Docusaurus specific
```

### 10. Environment Configuration

Create a `.env` file in the root directory with the following variables:

```env
# Authentication Configuration
AUTH_PROVIDER=Firebase # Or PocketBase, Auth0, etc.
AUTH_API_KEY=your_api_key_here
AUTH_DOMAIN=your_auth_domain

# RI Skill Configuration
RI_SKILL_ENDPOINT=https://your-ri-endpoint.com
RI_API_KEY=your_ri_api_key

# Other Configuration
NODE_ENV=development
```

### 11. Running in Production

To build and serve the textbook in production:

```bash
# Build the static files
npm run build

# Serve the built files locally for testing
npm run serve
```

For deployment to GitHub Pages:
```bash
# Deploy to GitHub Pages
npm run deploy
```