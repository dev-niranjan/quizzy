# API Contracts: Quizzy Quiz Game

**Date**: 2025-11-08  
**Feature**: Quizzy Quiz Game  
**Plan**: [plan.md](plan.md)

## External API: Open Trivia DB

This application uses the Open Trivia DB API as an external data source. All API calls are made client-side from the browser.

### Base URL

```
https://opentdb.com
```

### Endpoint 1: Get Categories

**Purpose**: Fetch all available quiz categories.

**Endpoint**: `GET /api_category.php`

**Request**:

- Method: GET
- Headers: None required
- Query Parameters: None
- Authentication: None required

**Response**:

**Success (200 OK)**:

```json
{
  "trivia_categories": [
    {
      "id": 9,
      "name": "General Knowledge"
    },
    {
      "id": 10,
      "name": "Entertainment: Books"
    },
    ...
  ]
}
```

**Response Fields**:

- `trivia_categories` (array): Array of category objects
  - `id` (number): Unique category identifier
  - `name` (string): Category display name

**Error Handling**:

- Network errors: Retry with exponential backoff (max 3 retries)
- Timeout: 10 second timeout, show error message
- Empty response: Show fallback message
- Malformed JSON: Show error, allow retry

**Usage**:

- Called once on app initialization
- Results cached in memory for session
- No rate limiting concerns (public API)

---

### Endpoint 2: Get Questions

**Purpose**: Fetch 10 random multiple-choice questions for a selected category.

**Endpoint**: `GET /api.php`

**Request**:

- Method: GET
- Headers: None required
- Query Parameters:
  - `amount` (number): Number of questions (always 10)
  - `category` (number): Category ID from categories endpoint
  - `type` (string): Question type (always "multiple")
  - `difficulty` (string, optional): "easy" | "medium" | "hard" (not used, API selects random)

**Example Request**:

```
GET https://opentdb.com/api.php?amount=10&category=18&type=multiple
```

**Response**:

**Success (200 OK)**:

```json
{
  "response_code": 0,
  "results": [
    {
      "category": "Science: Computers",
      "type": "multiple",
      "difficulty": "easy",
      "question": "What does LTS stand for in the software market?",
      "correct_answer": "Long Term Support",
      "incorrect_answers": [
        "Long Taco Service",
        "Ludicrous Transfer Speed",
        "Ludicrous Turbo Speed"
      ]
    },
    ...
  ]
}
```

**Response Fields**:

- `response_code` (number):
  - `0`: Success
  - `1`: No results (category has no questions)
  - `2`: Invalid parameter
  - `3`: Token not found
  - `4`: Token empty
- `results` (array): Array of question objects
  - `category` (string): Category name
  - `type` (string): Question type ("multiple")
  - `difficulty` (string): "easy" | "medium" | "hard"
  - `question` (string): Question text (may contain HTML entities like `&quot;`, `&#039;`, etc.)
  - `correct_answer` (string): Correct answer text (may contain HTML entities)
  - `incorrect_answers` (array): Array of 3 incorrect answer strings (may contain HTML entities)

**Response Code Handling**:

- `0`: Success - proceed with questions
- `1`: No results - show error message, allow category reselection
- `2`: Invalid parameter - log error, show generic error message
- `3`/`4`: Token issues - not applicable (no token used)

**Error Handling**:

- Network errors: Show error message with retry button
- Timeout: 10 second timeout, show error message
- Empty results: Show "No questions available" message
- Malformed JSON: Show error, allow retry
- `response_code !== 0`: Show appropriate error message based on code

**Usage**:

- Called when user selects a category
- Results used for single quiz session
- Not cached (fresh questions each quiz)

**Data Processing**:

- Decode HTML entities in question and answer texts
- Shuffle answer options (correct + incorrect) for display
- Validate response structure before use
- Ensure exactly 10 questions received

---

## Client-Side Storage Contracts

### localStorage: Highscore

**Key**: `quizzy-highscore`

**Format**:

```json
{
  "score": 8,
  "date": "2025-11-08T12:00:00.000Z",
  "category": "Science: Computers"
}
```

**Operations**:

- **Read**: On app initialization, load highscore if exists
- **Write**: After quiz completion, if new score > current highscore
- **Delete**: Not implemented (user can clear browser data)

**Error Handling**:

- localStorage disabled: Gracefully degrade, don't show highscore
- Quota exceeded: Log warning, don't update highscore
- Invalid data: Reset to default (score: 0)

---

### localStorage: Theme Preference

**Key**: `quizzy-theme`

**Format**:

```json
"light"
```

or

```json
"dark"
```

**Operations**:

- **Read**: On app initialization, load theme preference
- **Write**: On theme toggle
- **Delete**: Not implemented (user can clear browser data)

**Error Handling**:

- localStorage disabled: Use system preference or default to "light"
- Invalid value: Default to "light"

---

## API Integration Patterns

### Request Flow

1. **Category Fetch**:

   ```
   App Load → Fetch Categories → Display Categories → User Selects
   ```

2. **Question Fetch**:

   ```
   Category Selected → Show Loading → Fetch Questions → Validate Response → Display Quiz
   ```

3. **Error Recovery**:
   ```
   API Error → Show Error Message → Display Retry Button → User Clicks Retry → Retry Request
   ```

### Response Validation

All API responses MUST be validated before use:

1. Check HTTP status code (200 OK)
2. Parse JSON response
3. Validate response structure matches expected format
4. Check `response_code` field (for questions endpoint)
5. Validate array lengths and required fields
6. Decode HTML entities
7. Handle edge cases (empty arrays, null values)

### Retry Logic

- Maximum 3 retry attempts
- Exponential backoff: 1s, 2s, 4s delays
- Show loading state during retry
- After 3 failures, show permanent error message

### Timeout Handling

- 10 second timeout for all API requests
- Show timeout error message
- Allow retry after timeout
- Consider request failed if timeout exceeded
