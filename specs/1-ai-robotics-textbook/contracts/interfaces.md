# API Contracts: AI-Native Physical AI & Humanoid Robotics Textbook

**Branch**: `001-ai-textbook` | **Date**: 2025-12-10 | **Spec**: C:\Users\M Mehboob\AIBook\specs\1-ai-robotics-textbook\spec.md

## Chapter Frontmatter Interface (Markdown Metadata)

This interface defines the expected YAML frontmatter for each chapter's Markdown file, enabling Reusable Intelligence (RI) integration and authentication-based personalization.

```yaml
---
id: string # Unique chapter ID (slug-based)
title: string # Chapter title
module_id: string # Parent module ID
order: number # Sequence number within the module
reading_time: number # Estimated reading time in minutes
roman_urdu_key_terms: string[] # Array of key terms with Roman Urdu
diagrams: string[] # Array of diagram IDs for AI generation
examples: string[] # Array of example IDs
exercises: string[] # Array of exercise IDs
review_questions: string[] # Array of review question IDs
summary: string # Chapter summary
ri_skills: string[] # Array of RI skill identifiers (e.g., "chapter-summary", "exercise-generator")
ri_tags: string[] # Array of RI-specific tags (e.g., "physical-ai", "simulation")
requires_auth: boolean # True if chapter requires user authentication for access
personalize_options: object # Optional object for chapter-specific personalization settings
prerequisites: string[] # Array of chapter IDs that should be completed before this one
---
```

## Reusable Intelligence (RI) Skill Interface

This interface defines the structure for Reusable Intelligence skill definitions in the manifest file.

```json
{
  "name": "string", // Unique skill identifier
  "description": "string", // What the skill does
  "category": "string", // e.g., "content-generation", "assessment", "personalization"
  "input_schema": {
    // JSON schema for skill inputs
  },
  "output_schema": {
    // JSON schema for skill outputs
  },
  "parameters": {
    // Optional parameters specific to the skill
  },
  "execution_context": "server|client|both" // Where the skill executes
}
```

## Authentication Interface (Client-Side)

This interface represents the structure of a client-side authentication context, providing user state and authentication functions within the Docusaurus application.

```typescript
interface IAuthContext {
  isAuthenticated: boolean; // True if a user is currently logged in
  user: IUserProfile | null; // Currently authenticated user's profile, or null
  login: (credentials: any) => Promise<void>; // Function to handle user login
  logout: () => Promise<void>; // Function to handle user logout
  register: (userData: any) => Promise<void>; // Function to handle new user registration
  // ... other authentication-related functions as needed
}
```

## User Profile Interface (Client-Side)

This interface defines the structure of a user's profile, used for personalization features and stored client-side (e.g., in `AuthContext` or local storage).

```typescript
interface IUserProfile {
  id: string; // Unique user identifier
  name: string; // User's display name
  email: string; // User's email address
  software_experience: 'none' | 'beginner' | 'intermediate' | 'advanced';
  hardware_experience: 'none' | 'some' | 'experienced';
  learning_pace: 'slow' | 'average' | 'fast';
  preferred_language: 'english' | 'urdu' | 'roman_urdu'; // Preferred language for content personalization
  enrollment_date: string; // ISO date string when the user registered
  completed_chapters: string[]; // Array of completed chapter IDs
  current_module: string; // ID of the module the user is currently working on
  progress_percentage: number; // Overall progress in the textbook
  roles: string[]; // Array of user roles (e.g., "student", "premium")
  personalization_settings: {
    difficulty?: string;
    // ... other personalization attributes
  };
  // ... other personalization attributes
}
```

## Skill Execution Interface

This interface defines the structure for executing and recording RI skill usage.

```typescript
interface ISkillExecution {
  id: string; // Unique execution record ID
  skill_name: string; // Name of the skill executed
  user_id?: string; // User ID (if authenticated)
  chapter_id: string; // Chapter context where skill was used
  execution_time: string; // ISO date string
  input_parameters: object; // Parameters passed to the skill
  output_result: string; // Result of the skill execution
  feedback?: {
    rating?: number; // User rating of the skill output
    comment?: string; // User feedback on the skill output
  };
}
```

## Learning Path Interface

This interface defines the structure for personalized learning paths.

```typescript
interface ILearningPath {
  id: string; // Unique path identifier
  user_id: string; // User the path is tailored for
  name: string; // e.g., "Beginner Robotics Path"
  chapters_sequence: string[]; // Ordered list of chapter IDs
  created_date: string; // ISO date string
  last_updated: string; // ISO date string
  status: 'active' | 'completed' | 'archived';
  // ... other path attributes
}
```

## Component Integration Interface (MDX/JSX)

This defines how RI skills are integrated into Docusaurus content via MDX components.

```jsx
// Example usage in MDX files
<RIComponent
  skillName="chapter-summary-generator"
  parameters={{ chapterId: "module-1-chapter-1" }}
  fallbackContent="Generating summary..."
/>
```

## Authentication Guard Interface

This defines how authentication guards are implemented to protect content.

```jsx
// Example usage in MDX files
<ProtectedContent
  requiredAuth={true}
  accessLevel="registered"
  fallback={<LoginPrompt />}
>
  {/* Content that requires authentication */}
</ProtectedContent>
```

## Diagram Generation Request Interface

This interface defines the structure for requesting AI-generated diagrams.

```typescript
interface IDiagramGenerationRequest {
  id: string; // Unique request ID
  chapter_id: string; // ID of the chapter requesting the diagram
  concept_name: string; // Name of the concept being illustrated
  prompt_description: string; // Detailed description for AI generation
  style_guidelines: string; // Specifications for visual style
  status: 'pending' | 'processing' | 'completed' | 'failed';
  generated_image_url?: string; // Path to the generated image file
  created_at: string; // ISO date string when the request was made
}
```