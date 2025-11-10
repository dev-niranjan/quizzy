# Tasks: Quizzy Quiz Game

**Input**: Design documents from `/specs/001-quiz-game/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: Tests are OPTIONAL and explicitly excluded per feature specification non-goals.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3, US4)
- Include exact file paths in descriptions

## Path Conventions

- **Web app**: `src/` at repository root
- Paths follow plan.md structure: components/, hooks/, services/, utils/, types/

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [x] T001 Create Vite + React + TypeScript project structure
- [x] T002 Initialize project with React 18+ and TypeScript dependencies
- [x] T003 [P] Install and configure TailwindCSS with PostCSS
- [x] T004 [P] Initialize shadcn/ui component library
- [x] T005 [P] Configure TailwindCSS dark mode (class strategy) in tailwind.config.js
- [x] T006 [P] Set up project directory structure (src/components/, src/hooks/, src/services/, src/utils/, src/types/)

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T007 [P] Create TypeScript type definitions in src/types/index.ts (Category, Question, Answer, Score, Highscore, QuizState, ThemeState, TimerState)
- [x] T008 [P] Create HTML entity decoder utility function in src/utils/helpers.ts
- [x] T009 [P] Create answer shuffling utility function in src/utils/helpers.ts
- [x] T010 [P] Create localStorage utilities for highscore in src/utils/localStorage.ts (getHighscore, setHighscore, clearHighscore)
- [x] T011 [P] Create localStorage utilities for theme in src/utils/localStorage.ts (getTheme, setTheme)
- [x] T012 Create Open Trivia DB API service in src/services/api.ts with fetchCategories function
- [x] T013 Create Open Trivia DB API service in src/services/api.ts with fetchQuestions function
- [x] T014 Add error handling and retry logic to API service in src/services/api.ts
- [x] T015 Add response validation to API service in src/services/api.ts
- [x] T016 Create ErrorBoundary component in src/components/ErrorBoundary.tsx
- [x] T017 Create Loader component in src/components/Loader.tsx

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Category Selection and Quiz Start (Priority: P1) 🎯 MVP

**Goal**: Users can select a category from available options, and the system fetches 10 questions to start the quiz.

**Independent Test**: Load the application, verify categories are displayed in card format, select a category, and confirm that 10 questions are fetched and the first question is displayed.

### Implementation for User Story 1

- [x] T018 [P] [US1] Create Category component in src/components/Category.tsx for displaying category cards
- [x] T019 [US1] Implement category fetching on app load in src/components/App.tsx using useEffect
- [x] T020 [US1] Implement category selection handler in src/components/App.tsx
- [x] T021 [US1] Implement question fetching after category selection in src/components/App.tsx
- [x] T022 [US1] Add loading state display when fetching categories in src/components/App.tsx
- [x] T023 [US1] Add loading state display when fetching questions in src/components/App.tsx
- [x] T024 [US1] Implement error handling for category fetch failures in src/components/App.tsx
- [x] T025 [US1] Implement error handling for question fetch failures in src/components/App.tsx
- [x] T026 [US1] Add retry button for failed API requests in src/components/App.tsx
- [x] T027 [US1] Implement view state management (categories → loading → quiz) in src/components/App.tsx

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently. Users can select categories and start quizzes.

---

## Phase 4: User Story 2 - Answer Questions and Track Score (Priority: P2)

**Goal**: Users can answer quiz questions one at a time, see correct/incorrect highlighting, and track their score throughout the quiz.

**Independent Test**: Start a quiz, answer questions, verify correct answers are highlighted in green and incorrect answers in red, verify score updates correctly, and confirm questions progress sequentially.

### Implementation for User Story 2

- [x] T028 [P] [US2] Create QuestionCard component in src/components/QuestionCard.tsx for displaying questions and answer options
- [x] T029 [US2] Implement question display logic in src/components/QuestionCard.tsx (decode HTML entities, shuffle answers)
- [x] T030 [US2] Implement answer selection handler in src/components/QuestionCard.tsx
- [x] T031 [US2] Implement correct answer highlighting (green) in src/components/QuestionCard.tsx
- [x] T032 [US2] Implement incorrect answer highlighting (red) in src/components/QuestionCard.tsx
- [x] T033 [US2] Create useQuiz hook in src/hooks/useQuiz.ts for quiz state management
- [x] T034 [US2] Implement score tracking logic in src/hooks/useQuiz.ts
- [x] T035 [US2] Implement answer recording logic in src/hooks/useQuiz.ts
- [x] T036 [US2] Create Scoreboard component in src/components/Scoreboard.tsx for displaying current score
- [x] T037 [US2] Integrate Scoreboard component in src/components/App.tsx to display score during quiz
- [x] T038 [US2] Implement next question navigation after answer selection in src/components/App.tsx
- [x] T039 [US2] Add question number indicator (e.g., "Question 1 of 10") in src/components/QuestionCard.tsx

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently. Users can select categories, answer questions, and see their score update.

---

## Phase 5: User Story 3 - View Results and Play Again (Priority: P3)

**Goal**: After completing all 10 questions, users see their final score and can start a new quiz with the "Play Again" option.

**Independent Test**: Complete a quiz, verify the final score is displayed correctly as "X out of 10", click "Play Again", and confirm the user is returned to category selection with a fresh quiz ready.

### Implementation for User Story 3

- [x] T040 [US3] Implement quiz completion detection in src/hooks/useQuiz.ts (when all 10 questions answered)
- [x] T041 [US3] Update Scoreboard component in src/components/Scoreboard.tsx to display final results screen
- [x] T042 [US3] Implement final score calculation and display in src/components/Scoreboard.tsx
- [x] T043 [US3] Add "Play Again" button to results screen in src/components/Scoreboard.tsx
- [x] T044 [US3] Implement "Play Again" handler in src/components/App.tsx to reset quiz state and return to category selection
- [x] T045 [US3] Ensure fresh questions are fetched when starting new quiz via "Play Again" in src/components/App.tsx

**Checkpoint**: At this point, User Stories 1, 2, AND 3 should all work independently. Users can complete a full quiz cycle and start again.

---

## Phase 6: User Story 4 - Highscore Persistence (Priority: P4)

**Goal**: The system stores the user's highest score in localStorage and displays it in the top right corner, persisting across browser sessions.

**Independent Test**: Complete a quiz with a score, verify the highscore appears in the top right corner, close and reopen the application, and confirm the highscore persists.

### Implementation for User Story 4

- [x] T046 [US4] Implement highscore comparison logic in src/hooks/useQuiz.ts (compare final score to stored highscore)
- [x] T047 [US4] Implement highscore update logic in src/hooks/useQuiz.ts (save to localStorage when new record)
- [x] T048 [US4] Implement highscore loading on app initialization in src/components/App.tsx
- [x] T049 [US4] Create highscore display component/widget in src/components/App.tsx (top right corner)
- [x] T050 [US4] Implement highscore display update when new highscore achieved in src/components/App.tsx
- [x] T051 [US4] Add graceful degradation for localStorage unavailable in src/utils/localStorage.ts

**Checkpoint**: At this point, all user stories should be complete. Highscore persists and displays correctly.

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Additional features and improvements that enhance the user experience

- [ ] T055 [P] Create useTimer hook in src/hooks/useTimer.ts for per-question timer functionality
- [ ] T056 [P] Integrate timer display in src/components/QuestionCard.tsx
- [ ] T057 [P] Implement timer expiration handling (auto-advance or mark incorrect) in src/components/QuestionCard.tsx
- [x] T058 Add CSS animations for answer highlighting transitions in src/components/QuestionCard.tsx
- [x] T059 Add CSS animations for correct answer feedback in src/components/QuestionCard.tsx
- [x] T060 Improve error messages with user-friendly text in src/components/App.tsx
- [x] T061 Add keyboard navigation support (Tab, Enter/Space) in src/components/QuestionCard.tsx
- [x] T062 Add ARIA labels and semantic HTML for accessibility in all components
- [x] T063 Ensure responsive design works on mobile devices (test all components)
- [x] T064 Add focus indicators for keyboard navigation in all interactive components
- [x] T065 Run quickstart.md validation checklist
- [x] T066 Update Readme.md docs

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3-6)**: All depend on Foundational phase completion
  - User stories can then proceed sequentially in priority order (P1 → P2 → P3 → P4)
  - Or in parallel if team capacity allows (after foundational)
- **Polish (Phase 7)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **User Story 2 (P2)**: Can start after Foundational (Phase 2) - Depends on US1 for question display
- **User Story 3 (P3)**: Can start after Foundational (Phase 2) - Depends on US2 for quiz completion
- **User Story 4 (P4)**: Can start after Foundational (Phase 2) - Depends on US3 for final score

### Within Each User Story

- Types/utilities before components
- Components before integration
- Core implementation before polish features
- Story complete before moving to next priority

### Parallel Opportunities

- All Setup tasks marked [P] can run in parallel (T003-T006)
- All Foundational tasks marked [P] can run in parallel (T007-T011, T016-T017)
- Once Foundational phase completes:
  - US1 tasks T018-T027 can proceed sequentially
  - US2 tasks T028-T039 can proceed after US1
  - US3 tasks T040-T045 can proceed after US2
  - US4 tasks T046-T051 can proceed after US3
- Polish phase tasks marked [P] can run in parallel (T052-T057)

---

## Parallel Example: Foundational Phase

```bash
# Launch all parallel foundational tasks together:
Task: "Create TypeScript type definitions in src/types/index.ts"
Task: "Create HTML entity decoder utility function in src/utils/helpers.ts"
Task: "Create answer shuffling utility function in src/utils/helpers.ts"
Task: "Create localStorage utilities for highscore in src/utils/localStorage.ts"
Task: "Create localStorage utilities for theme in src/utils/localStorage.ts"
Task: "Create ErrorBoundary component in src/components/ErrorBoundary.tsx"
Task: "Create Loader component in src/components/Loader.tsx"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL - blocks all stories)
3. Complete Phase 3: User Story 1
4. **STOP and VALIDATE**: Test User Story 1 independently
5. Deploy/demo if ready

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 → Test independently → Deploy/Demo (MVP!)
3. Add User Story 2 → Test independently → Deploy/Demo
4. Add User Story 3 → Test independently → Deploy/Demo
5. Add User Story 4 → Test independently → Deploy/Demo
6. Add Polish features → Final polish → Deploy/Demo
7. Each story adds value without breaking previous stories

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - Developer A: User Story 1 (Category Selection)
   - Developer B: Prepare User Story 2 components (QuestionCard)
   - Developer C: Prepare User Story 3 components (Scoreboard)
3. After US1 complete:
   - Developer A: User Story 2 (Answer Questions)
   - Developer B: User Story 3 (Results)
   - Developer C: User Story 4 (Highscore)
4. Stories complete and integrate independently

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- No test tasks included (explicitly excluded per feature spec)
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- Avoid: vague tasks, same file conflicts, cross-story dependencies that break independence
- All components must be accessible (keyboard navigation, ARIA labels, semantic HTML)
- All API calls must handle errors gracefully with retry functionality
- localStorage operations must handle disabled/unavailable scenarios gracefully
