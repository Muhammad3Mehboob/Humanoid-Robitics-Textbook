# Data Model: AI-Native Physical AI & Humanoid Robotics Textbook

**Branch**: `001-ai-textbook` | **Date**: 2025-12-10 | **Spec**: C:\Users\M Mehboob\AIBook\specs\1-ai-robotics-textbook\spec.md

## Conceptual Entities

### 1. Module
*   **Description**: A top-level organizational unit for the textbook.
*   **Attributes**:
    *   `name`: String (e.g., "Physical AI Foundations")
    *   `id`: String (unique identifier, slug-based)
    *   `chapters`: Array of Chapter IDs (contains 3 chapters)
    *   `order`: Integer (sequence number of the module)
*   **Relationships**: Contains Chapters.
*   **Validation**: Must contain exactly 3 chapters.

### 2. Chapter
*   **Description**: A discrete learning unit within a module.
*   **Attributes**:
    *   `title`: String (e.g., "What is Physical AI?")
    *   `id`: String (unique identifier, slug-based)
    *   `module_id`: String (foreign key to Module)
    *   `order`: Integer (sequence number within the module)
    *   `reading_time`: Integer (estimated in minutes, ~10-15)
    *   `language`: String (e.g., "English")
    *   `roman_urdu_key_terms`: Array of Strings (5-10 key terms with Roman Urdu translations)
    *   `diagrams`: Array of Diagram IDs (AI-generated descriptions)
    *   `examples`: Array of Strings (real-world robotics scenarios)
    *   `exercises`: Array of Exercise IDs (easy, medium, challenge)
    *   `review_questions`: Array of Strings (5-7 conceptual questions)
    *   `summary`: String (concise summary text)
    *   `ri_skills`: Array of Strings (metadata for Reusable Intelligence skills, e.g., `["chapter-summary", "exercise-generator"]`)
    *   `ri_tags`: Array of Strings (metadata tags for RI, e.g., `["physical-ai", "beginner"]`)
    *   `requires_auth`: Boolean (true if chapter requires authentication, e.g., Capstone chapters)
    *   `personalize_options`: Object (e.g., `{"difficulty": "beginner"}` for tailoring)
    *   `prerequisites`: Array of String (IDs of chapters that should be completed before this one)
*   **Relationships**: Belongs to a Module. Contains Concepts, Diagrams, Examples, Exercises, Review Questions.
*   **Validation**: Must be readable in 10-15 minutes. Must include clear English explanations. Must provide 5-10 Roman Urdu key terms. Must contain exercises (easy, medium, challenge) and 5-7 review questions.

### 3. Concept
*   **Description**: A core idea explained in the textbook.
*   **Attributes**:
    *   `name`: String (e.g., "Embodied Intelligence")
    *   `english_explanation`: String
    *   `roman_urdu_translation`: String (optional, for key terms)
    *   `diagram_reference`: String (ID of related diagram)
*   **Relationships**: Part of a Chapter.

### 4. Diagram
*   **Description**: A visual representation (AI-generated description) supporting a concept.
*   **Attributes**:
    *   `description`: String (textual description for AI generation)
    *   `context_chapter_id`: String (foreign key to Chapter)
    *   `alt_text`: String (accessibility text)
    *   `tags`: Array of Strings (for categorization)
    *   `image_url`: String (path to the generated image file)
    *   `prompt_used`: String (the exact prompt sent to the AI for generation)
*   **Relationships**: Associated with a Chapter/Concept.

### 5. Example
*   **Description**: A real-world robotics scenario illustrating a concept.
*   **Attributes**:
    *   `description`: String
    *   `context_chapter_id`: String (foreign key to Chapter)
    *   `difficulty_level`: Enum ("beginner", "intermediate", "advanced")
*   **Relationships**: Associated with a Chapter.

### 6. Exercise
*   **Description**: A learning activity with varying difficulty levels.
*   **Attributes**:
    *   `question`: String
    *   `difficulty`: Enum ("easy", "medium", "challenge")
    *   `context_chapter_id`: String (foreign key to Chapter)
    *   `solution`: String (hidden until revealed)
    *   `hints`: Array of Strings (progressive hints)
*   **Relationships**: Associated with a Chapter.

### 7. Review Question
*   **Description**: A conceptual question to assess understanding.
*   **Attributes**:
    *   `question`: String
    *   `context_chapter_id`: String (foreign key to Chapter)
    *   `answer`: String
    *   `type`: Enum ("multiple-choice", "short-answer", "long-answer")
*   **Relationships**: Associated with a Chapter.

### 8. RI Skill
*   **Description**: A reusable AI function or pedagogical element.
*   **Attributes**:
    *   `name`: String (e.g., "chapter-summary-generator")
    *   `manifest_path`: String (path to skill definition, e.g., `ai-skills/manifest.json`)
    *   `parameters`: Object (optional, specific to the skill)
    *   `description`: String (what the skill does)
    *   `input_schema`: Object (JSON schema for skill inputs)
    *   `output_schema`: Object (JSON schema for skill outputs)
    *   `category`: String (e.g., "content-generation", "assessment", "personalization")
    *   `execution_context`: String ("server"|"client"|"both")
*   **Relationships**: Linked via Chapter metadata (`ri_skills`).

### 9. Sub-Agent Suggestion
*   **Description**: A recommendation for a specialized AI agent.
*   **Attributes**:
    *   `agent_type`: String (e.g., "Perception agent")
    *   `context_concept`: String (the concept the agent assists with)
    *   `description`: String (what the agent does)
    *   `parameters`: Object (optional, specific to the agent)
*   **Relationships**: Part of a Chapter (conceptual).

### 10. Authentication Hook
*   **Description**: A conceptual mechanism for chapter access control and personalization.
*   **Attributes**:
    *   `type`: Enum ("chapter-gating", "personalization")
    *   `chapter_id`: String (foreign key to Chapter, if chapter-gating)
    *   `required_roles`: Array of Strings (roles needed for access)
    *   `access_level`: Enum ("public", "registered", "premium", "admin")
*   **Relationships**: Integrates with Chapter (`requires_auth`).

### 11. User Profile
*   **Description**: Conceptual data about a student for personalization.
*   **Attributes**:
    *   `user_id`: String (unique identifier)
    *   `name`: String (user's display name)
    *   `email`: String (user's email address)
    *   `software_experience`: String (e.g., "none", "beginner", "intermediate", "advanced")
    *   `hardware_experience`: String (e.g., "none", "some", "experienced")
    *   `learning_pace`: String (e.g., "slow", "average", "fast")
    *   `preferred_language`: String (e.g., "english", "urdu", "roman_urdu")
    *   `enrollment_date`: Date (when the user registered)
    *   `completed_chapters`: Array of String (IDs of completed chapters)
    *   `current_module`: String (ID of the module the user is currently working on)
    *   `progress_percentage`: Number (overall progress in the textbook)
    *   `personalization_settings`: Object (user preferences for content delivery)
*   **Relationships**: Used for personalizing Chapter content and sequencing.

### 12. Skill Execution Record
*   **Description**: Record of a skill being executed, for tracking and analytics.
*   **Attributes**:
    *   `id`: String (unique identifier)
    *   `skill_name`: String (name of the skill executed)
    *   `user_id`: String (user who triggered the skill)
    *   `chapter_id`: String (chapter context where skill was used)
    *   `execution_time`: Date (when the skill was executed)
    *   `input_parameters`: Object (parameters passed to the skill)
    *   `output_result`: String (result of the skill execution)
    *   `feedback`: Object (user feedback on the skill output)
*   **Relationships**: Links to User Profile and Chapter.

### 13. Learning Path
*   **Description**: A personalized sequence of chapters tailored to a user's profile and progress.
*   **Attributes**:
    *   `id`: String (unique identifier)
    *   `user_id`: String (user the path is tailored for)
    *   `name`: String (e.g., "Beginner Robotics Path", "Advanced AI Path")
    *   `chapters_sequence`: Array of String (ordered list of chapter IDs)
    *   `created_date`: Date (when the path was created)
    *   `last_updated`: Date (when the path was last modified)
    *   `status`: Enum ("active", "completed", "archived")
*   **Relationships**: Associated with User Profile.

### 14. Diagram Generation Request
*   **Description**: A request for AI to generate a diagram based on a textual description.
*   **Attributes**:
    *   `id`: String (unique identifier)
    *   `chapter_id`: String (ID of the chapter requesting the diagram)
    *   `concept_name`: String (name of the concept being illustrated)
    *   `prompt_description`: String (detailed description for the AI to generate the image)
    *   `style_guidelines`: String (specifications for the visual style)
    *   `status`: Enum ("pending", "processing", "completed", "failed")
    *   `generated_image_url`: String (path to the generated image file)
    *   `created_at`: Date (when the request was made)
*   **Relationships**: Associated with a Chapter and Concept.