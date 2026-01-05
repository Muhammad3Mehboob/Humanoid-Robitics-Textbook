# Data Model: AI-Native Docusaurus Textbook for Physical AI & Humanoid Robotics

**Feature**: AI-Native Docusaurus Textbook for Physical AI & Humanoid Robotics
**Date**: 2025-12-12
**Modeler**: Claude Code

## Entity Models

### User
**Description**: Represents a student or educator using the textbook platform
**Fields**:
- `id` (string, UUID): Unique identifier for the user
- `email` (string): User's email address (unique, required)
- `password_hash` (string): Hashed password (required)
- `name` (string): User's full name (required)
- `created_at` (datetime): Account creation timestamp (required)
- `updated_at` (datetime): Last update timestamp (required)
- `background_level` (enum): User's technical background ("beginner", "intermediate", "advanced") (required)
- `language_preference` (enum): Preferred language ("en", "ur") (default: "en")
- `last_accessed_chapter` (string): Path to last accessed chapter (optional)

**Relationships**:
- One-to-many with UserPreferences
- One-to-many with UserProgress

**Validation Rules**:
- Email must be valid email format
- Password must meet security requirements (8+ chars, mixed case, numbers)
- Background level must be one of the specified enum values
- Language preference must be one of supported languages

### UserPreferences
**Description**: Stores user-specific preferences for personalization
**Fields**:
- `id` (string, UUID): Unique identifier for the preference record
- `user_id` (string, UUID): Reference to the user (required, foreign key)
- `difficulty_override` (enum): Manual difficulty setting ("default", "easier", "harder")
- `learning_style` (enum): Preferred learning style ("visual", "text", "hands_on", "mixed")
- `technical_depth` (enum): Desired technical depth ("basic", "intermediate", "advanced")
- `hide_advanced_sections` (boolean): Whether to hide hardware-intensive sections (default: false)
- `created_at` (datetime): Record creation timestamp (required)
- `updated_at` (datetime): Last update timestamp (required)

**Relationships**:
- Many-to-one with User (user_id)

**Validation Rules**:
- user_id must reference an existing user
- All enum fields must be valid values

### Chapter
**Description**: Represents a single chapter in the textbook curriculum
**Fields**:
- `id` (string, UUID): Unique identifier for the chapter
- `module_id` (string): Reference to the module (required, foreign key)
- `week_number` (integer): Week number in the curriculum (1-13) (required)
- `chapter_number` (integer): Chapter number within the week (required)
- `title` (string): Chapter title (required)
- `slug` (string): URL-friendly identifier (required, unique per module)
- `learning_objectives` (text): List of learning objectives (required)
- `theory_content` (text): Main theoretical content (required)
- `examples` (text): Code and practical examples (required)
- `code_samples` (text): Programming examples and snippets (required)
- `hands_on_lab` (text): Lab exercise content (required)
- `assignments` (text): Assignment questions (required)
- `quiz_questions` (json): Array of quiz questions in JSON format (required)
- `created_at` (datetime): Record creation timestamp (required)
- `updated_at` (datetime): Last update timestamp (required)

**Relationships**:
- Many-to-one with Module (module_id)
- One-to-many with ChapterTranslation

**Validation Rules**:
- Week number must be between 1 and 13
- Chapter number must be positive
- Slug must be unique within the module
- Quiz questions must follow specified format

### Module
**Description**: Represents a major curriculum module in the textbook
**Fields**:
- `id` (string, UUID): Unique identifier for the module
- `module_number` (integer): Module number (0-5) (required)
- `name` (string): Module name (required)
- `description` (text): Module description (required)
- `start_week` (integer): Starting week number (required)
- `end_week` (integer): Ending week number (required)
- `created_at` (datetime): Record creation timestamp (required)
- `updated_at` (datetime): Last update timestamp (required)

**Relationships**:
- One-to-many with Chapter
- One-to-many with ModuleTranslation

**Validation Rules**:
- Module number must be between 0 and 5
- Start week must be less than or equal to end week
- Start week must be between 1 and 13
- End week must be between 1 and 13

### ChapterTranslation
**Description**: Stores translated versions of chapters (Urdu translations)
**Fields**:
- `id` (string, UUID): Unique identifier for the translation
- `chapter_id` (string, UUID): Reference to the original chapter (required, foreign key)
- `language_code` (enum): Target language ("ur") (required)
- `learning_objectives_ur` (text): Translated learning objectives (required)
- `theory_content_ur` (text): Translated theory content (required)
- `examples_ur` (text): Translated examples (required)
- `code_samples_ur` (text): Translated code samples (technical terms preserved) (required)
- `hands_on_lab_ur` (text): Translated lab content (required)
- `assignments_ur` (text): Translated assignments (required)
- `quiz_questions_ur` (json): Translated quiz questions in JSON format (required)
- `translated_at` (datetime): Translation timestamp (required)
- `translator_id` (string, UUID): Reference to translator (if applicable)

**Relationships**:
- Many-to-one with Chapter (chapter_id)

**Validation Rules**:
- chapter_id must reference an existing chapter
- language_code must be "ur" for now (extensible for other languages)
- All translated fields must exist for the language

### UserProgress
**Description**: Tracks user progress through the textbook
**Fields**:
- `id` (string, UUID): Unique identifier for the progress record
- `user_id` (string, UUID): Reference to the user (required, foreign key)
- `chapter_id` (string, UUID): Reference to the chapter (required, foreign key)
- `completed` (boolean): Whether the chapter is completed (default: false)
- `progress_percentage` (integer): Progress percentage (0-100) (default: 0)
- `time_spent_seconds` (integer): Time spent on chapter in seconds (default: 0)
- `last_accessed_at` (datetime): Last access timestamp (required)
- `completed_at` (datetime): Completion timestamp (optional)
- `quiz_score` (integer): Score on chapter quiz (0-100) (optional)

**Relationships**:
- Many-to-one with User (user_id)
- Many-to-one with Chapter (chapter_id)

**Validation Rules**:
- user_id must reference an existing user
- chapter_id must reference an existing chapter
- progress_percentage must be between 0 and 100
- quiz_score must be between 0 and 100 if provided

### SystemSettings
**Description**: Stores system-wide configuration settings
**Fields**:
- `id` (string, UUID): Unique identifier for the setting
- `setting_key` (string): Setting identifier (required, unique)
- `setting_value` (text): Setting value (required)
- `setting_type` (enum): Data type of the setting ("string", "number", "boolean", "json") (required)
- `description` (text): Setting description (optional)
- `created_at` (datetime): Record creation timestamp (required)
- `updated_at` (datetime): Last update timestamp (required)

**Validation Rules**:
- setting_key must be unique
- setting_type must be one of the specified enum values
- setting_value must be valid for the specified type

## Database Schema Notes

### Indexes
- Users table: Index on email for authentication
- UserProgress table: Composite index on user_id and chapter_id for progress tracking
- Chapter table: Index on module_id and week_number for curriculum navigation
- ChapterTranslation table: Index on chapter_id and language_code for translation lookup

### Constraints
- Foreign key relationships enforced at database level
- Unique constraints on email and chapter slug within module
- Check constraints for enum values and value ranges
- Not null constraints on required fields

## State Transitions

### User States
- `registered`: User has created account but not completed onboarding
- `active`: User is actively using the platform
- `inactive`: User has not accessed the platform in 90+ days

### Chapter States
- `draft`: Chapter is being created/edited
- `review`: Chapter is under review
- `published`: Chapter is available to users
- `archived`: Chapter is no longer part of curriculum (rare)

## API Contract Considerations

The data model supports the following API operations:
- User authentication and profile management
- Chapter content retrieval and personalization
- Progress tracking and reporting
- Translation services
- Curriculum navigation