# Data Model: Quizzy Quiz Game

**Date**: 2025-11-08  
**Feature**: Quizzy Quiz Game  
**Plan**: [plan.md](plan.md)

## Entities

### Category

Represents a quiz category from Open Trivia DB API.

**Fields**:

- `id` (number): Unique category identifier from API
- `name` (string): Category display name

**Source**: Fetched from `https://opentdb.com/api_category.php`

**API Response Structure**:

```json
{
  "trivia_categories": [
    {
      "id": 9,
      "name": "General Knowledge"
    },
    ...
  ]
}
```

**Validation Rules**:

- `id` must be a positive integer
- `name` must be a non-empty string
- Both fields required

**State Transitions**: None (read-only data)

---

### Question

Represents a quiz question with answer options.

**Fields**:

- `question` (string): Question text (may contain HTML entities)
- `correct_answer` (string): Correct answer text
- `incorrect_answers` (string[]): Array of 3 incorrect answers
- `category` (string): Category name
- `difficulty` (string): "easy" | "medium" | "hard"
- `type` (string): "multiple" (always for this app)

**Source**: Fetched from `https://opentdb.com/api.php?amount=10&category={id}&type=multiple`

**API Response Structure**:

```json
{
  "response_code": 0,
  "results": [
    {
      "category": "Science: Computers",
      "type": "multiple",
      "difficulty": "easy",
      "question": "What does LTS stand for?",
      "correct_answer": "Long Term Support",
      "incorrect_answers": ["Long Taco Service", "Ludicrous Transfer Speed", "Ludicrous Turbo Speed"]
    },
    ...
  ]
}
```

**Validation Rules**:

- `question` must be non-empty string
- `correct_answer` must be non-empty string
- `incorrect_answers` must be array of exactly 3 strings
- `response_code` must be 0 for success
- All fields required

**Computed Fields**:

- `allAnswers` (string[]): Shuffled array of all 4 answers (correct + incorrect)
- `decodedQuestion` (string): HTML entity decoded question text

**State Transitions**: None (read-only data)

---

### Answer

Represents a user's answer selection for a question.

**Fields**:

- `questionIndex` (number): Index of the question being answered (0-9)
- `selectedAnswer` (string): The answer text selected by user
- `isCorrect` (boolean): Whether the selected answer matches correct_answer
- `timestamp` (number): When answer was selected (milliseconds since epoch)

**Validation Rules**:

- `questionIndex` must be between 0 and 9
- `selectedAnswer` must be non-empty string
- `isCorrect` computed by comparing selectedAnswer to question.correct_answer

**State Transitions**:

- Created when user selects an answer
- Immutable after creation

---

### Score

Represents the current quiz score.

**Fields**:

- `correct` (number): Number of correct answers (0-10)
- `total` (number): Total questions answered (always 10)
- `percentage` (number): Calculated percentage (correct / total \* 100)

**Validation Rules**:

- `correct` must be between 0 and 10
- `total` always 10
- `percentage` calculated field (0-100)

**State Transitions**:

- Initialized at 0/10
- Increments when correct answer selected
- Finalized when all 10 questions answered

---

### Highscore

Represents the user's best score across all quiz sessions.

**Fields**:

- `score` (number): Highest score achieved (0-10)
- `date` (string): ISO date string when highscore was achieved
- `category` (string, optional): Category name when highscore was achieved

**Storage**: Browser localStorage

**Storage Key**: `quizzy-highscore`

**Storage Format**:

```json
{
  "score": 8,
  "date": "2025-11-08T12:00:00.000Z",
  "category": "Science: Computers"
}
```

**Validation Rules**:

- `score` must be between 0 and 10
- `date` must be valid ISO date string
- `category` optional string

**State Transitions**:

- Created when first quiz completed
- Updated when new score exceeds current highscore
- Persisted to localStorage on update

---

### QuizState

Represents the current state of the quiz application.

**Fields**:

- `currentView` (string): Current view state
  - "categories": Category selection screen
  - "loading": Loading questions
  - "quiz": Active quiz
  - "results": Results screen
  - "error": Error state
- `selectedCategory` (Category | null): Currently selected category
- `questions` (Question[]): Array of 10 questions for current quiz
- `currentQuestionIndex` (number): Index of current question (0-9)
- `answers` (Answer[]): Array of user answers
- `score` (Score): Current score object
- `highscore` (Highscore | null): User's highscore
- `error` (Error | null): Current error state
- `loading` (boolean): Loading state flag

**Validation Rules**:

- `currentView` must be one of valid view states
- `currentQuestionIndex` must be between 0 and 9 when in quiz view
- `questions` must have exactly 10 items when quiz active
- `answers` length must match questions answered

**State Transitions**:

- Initial: `currentView: "categories"`, all other fields null/empty
- Category selected: `currentView: "loading"`, `selectedCategory` set
- Questions loaded: `currentView: "quiz"`, `questions` populated
- Answer selected: `answers` updated, `score` updated
- Quiz complete: `currentView: "results"`, `highscore` updated if needed
- Error: `currentView: "error"`, `error` set
- Play again: Reset to initial state

---

### ThemeState

Represents the application theme state.

**Fields**:

- `theme` (string): Current theme ("light" | "dark")
- `systemPreference` (string): System theme preference ("light" | "dark")

**Storage**: Browser localStorage (optional)

**Storage Key**: `quizzy-theme`

**State Transitions**:

- Initial: Detect system preference or default to "light"
- Toggle: Switch between "light" and "dark"
- Persist: Save to localStorage on change

---

### TimerState

Represents the question timer state.

**Fields**:

- `timeRemaining` (number): Seconds remaining (0-30)
- `isActive` (boolean): Whether timer is running
- `duration` (number): Total timer duration in seconds (default: 30)

**State Transitions**:

- Start: `isActive: true`, `timeRemaining: duration`
- Tick: `timeRemaining` decrements by 1 each second
- Expire: `timeRemaining: 0`, `isActive: false`
- Reset: `timeRemaining: duration`, `isActive: false`

---

## Relationships

- **Category** → **Question**: One-to-many (one category has many questions)
- **Question** → **Answer**: One-to-one (one question has one user answer)
- **QuizState** → **Category**: One-to-one (one selected category per quiz)
- **QuizState** → **Question[]**: One-to-many (one quiz has 10 questions)
- **QuizState** → **Answer[]**: One-to-many (one quiz has up to 10 answers)
- **QuizState** → **Score**: One-to-one (one score per quiz)
- **QuizState** → **Highscore**: One-to-one (one highscore per user)

## Data Flow

1. **Category Selection**: Fetch categories → Display → User selects → Store in QuizState
2. **Question Loading**: Fetch questions for category → Parse → Store in QuizState
3. **Answer Submission**: User selects answer → Create Answer → Update Score → Store in QuizState
4. **Quiz Completion**: All answers submitted → Calculate final score → Update Highscore if needed → Persist to localStorage
5. **Theme Toggle**: User toggles theme → Update ThemeState → Persist to localStorage → Apply CSS class

## Validation Utilities

### Question Validation

- Decode HTML entities in question text
- Shuffle answer options (correct + incorrect)
- Validate API response structure
- Handle malformed responses gracefully

### Score Validation

- Ensure score doesn't exceed total questions
- Validate highscore updates (only if new score is higher)
- Handle localStorage errors gracefully

### API Response Validation

- Check `response_code` (0 = success)
- Validate question structure
- Ensure required fields present
- Handle empty results array
