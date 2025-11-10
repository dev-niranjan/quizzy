# Research: Quizzy Quiz Game

**Date**: 2025-11-08  
**Feature**: Quizzy Quiz Game  
**Plan**: [plan.md](plan.md)

## Technology Decisions

### React Functional Components with Hooks

**Decision**: Use React functional components with useState and useEffect hooks for state management and side effects.

**Rationale**:

- Modern React best practice (React 18+)
- Simpler than class components
- Better performance with hooks
- Easier to test and maintain
- Aligns with constitution requirement for React framework

**Alternatives considered**:

- Class components: More verbose, harder to maintain
- State management libraries (Redux, Zustand): Unnecessary complexity for single-page app with simple state
- Context API: Overkill for app-level state that can be managed in App component

### TailwindCSS for Styling

**Decision**: Use TailwindCSS utility-first CSS framework for all styling.

**Rationale**:

- Rapid development with utility classes
- Consistent design system
- Responsive design built-in
- Small bundle size with purging
- Aligns with constitution requirement

**Alternatives considered**:

- CSS Modules: More verbose, requires separate files
- Styled Components: Runtime overhead, more complex setup
- Plain CSS: Slower development, harder to maintain consistency

### shadcn/ui Component Library

**Decision**: Use shadcn/ui for accessible UI components built on Radix UI and Tailwind.

**Rationale**:

- Built on Radix UI (accessibility-first)
- TailwindCSS integration
- Copy-paste component pattern (no runtime dependency)
- WCAG compliant out of the box
- Aligns with constitution accessibility requirements

**Alternatives considered**:

- Material-UI: Larger bundle size, opinionated design
- Chakra UI: Runtime dependency, less flexible
- Custom components: More development time, accessibility concerns

### Open Trivia DB API Integration

**Decision**: Use Open Trivia DB API for quiz questions and categories.

**Rationale**:

- Free, no authentication required
- Large question database
- Multiple categories available
- Well-documented API
- Supports multiple choice questions

**API Endpoints**:

- Categories: `https://opentdb.com/api_category.php`
- Questions: `https://opentdb.com/api.php?amount=10&category={id}&type=multiple`

**Error Handling Strategy**:

- Network errors: Display error message with retry button
- Empty responses: Show fallback message
- Timeout handling: 10-second timeout with retry option
- Malformed responses: Validate response structure before use

**Alternatives considered**:

- Custom question database: Requires backend (violates constitution)
- Other trivia APIs: Less reliable or require authentication

### localStorage for Highscore Persistence

**Decision**: Use browser localStorage to persist user highscore.

**Rationale**:

- Client-side only (no backend needed)
- Simple API
- Persists across sessions
- No server costs
- Aligns with constitution client-side architecture

**Implementation Considerations**:

- Handle localStorage disabled/unavailable gracefully
- Use try-catch for localStorage operations
- Fallback to in-memory storage if unavailable
- Key naming: `quizzy-highscore`

**Alternatives considered**:

- sessionStorage: Doesn't persist across sessions
- IndexedDB: Overkill for single value
- Cookies: More complex, privacy concerns

### Dark/Light Theme Toggle

**Decision**: Implement theme toggle using CSS variables and localStorage persistence.

**Rationale**:

- Better user experience
- Accessibility benefit (reduced eye strain)
- Modern web app standard
- Can persist preference in localStorage

**Implementation Approach**:

- Use TailwindCSS dark mode (class strategy)
- Toggle class on root element
- Persist preference in localStorage
- Default to system preference or light mode

**Alternatives considered**:

- CSS media query only: No user control
- Theme provider library: Unnecessary complexity

### Question Timer

**Decision**: Implement per-question timer using React hooks (useState + useEffect).

**Rationale**:

- Adds gamification element
- Encourages quick thinking
- Simple to implement with hooks
- Can be optional or configurable

**Implementation Approach**:

- Timer starts when question displays
- Countdown from configurable duration (e.g., 30 seconds)
- Auto-advance or mark as incorrect when timer expires
- Visual countdown indicator

**Alternatives considered**:

- No timer: Less engaging
- Global quiz timer: Less granular feedback

## Architecture Patterns

### Component Structure

**Decision**: Hierarchical component structure with App as container, specialized components for features.

**Rationale**:

- Clear separation of concerns
- Reusable components
- Easy to test individual components
- Aligns with React best practices

**Component Hierarchy**:

```
App (state management, routing)
├── Category (category selection)
├── QuestionCard (question display)
├── Scoreboard (score/results)
├── Loader (loading states)
└── ErrorBoundary (error handling)
```

### State Management

**Decision**: useState hooks in App component for quiz state, custom hooks for reusable logic.

**Rationale**:

- Simple state needs don't require complex state management
- Custom hooks extract reusable logic (useQuiz, useTheme, useTimer)
- Easy to understand and maintain
- No external dependencies

**State Structure**:

- Quiz state: currentQuestionIndex, score, questions, selectedCategory
- UI state: loading, error, theme
- Timer state: timeRemaining, isActive

### Error Handling Strategy

**Decision**: ErrorBoundary component for React errors, try-catch for API calls, user-friendly error messages.

**Rationale**:

- Prevents app crashes
- Better user experience
- Allows recovery (retry functionality)
- Aligns with constitution API integration requirements

**Error Types**:

- Network errors: Show retry button
- API errors: Show error message with retry
- React errors: ErrorBoundary fallback UI
- localStorage errors: Graceful degradation

## Performance Considerations

### Code Splitting

**Decision**: Not required for initial implementation (small app size).

**Rationale**:

- Single-page app with limited components
- Vite handles optimization
- Can add later if bundle size grows

### API Response Caching

**Decision**: Cache categories list in memory, cache questions per session only.

**Rationale**:

- Categories rarely change
- Questions should be fresh each quiz
- Simple in-memory caching sufficient
- No need for complex caching strategy

### Animation Performance

**Decision**: Use CSS transitions/animations for answer highlighting and transitions.

**Rationale**:

- GPU-accelerated
- Smooth 60fps performance
- Simple to implement
- No JavaScript animation library needed

## Accessibility Considerations

### Keyboard Navigation

**Decision**: All interactive elements must be keyboard accessible.

**Implementation**:

- Tab navigation through answer options
- Enter/Space to select answer
- Focus indicators visible
- Skip links if needed

### Screen Reader Support

**Decision**: Use semantic HTML and ARIA labels.

**Implementation**:

- Proper heading hierarchy
- ARIA labels for buttons
- Live regions for score updates
- Alt text for images (if any)

### Color Contrast

**Decision**: Ensure WCAG AA compliance (4.5:1 ratio for text).

**Implementation**:

- Use TailwindCSS color palette (WCAG compliant)
- Test with contrast checker
- Don't rely solely on color for information

## Security Considerations

### API Data Sanitization

**Decision**: Sanitize HTML entities in API responses before display.

**Rationale**:

- Open Trivia DB returns HTML-encoded entities
- Prevent XSS attacks
- Use DOMParser or decodeHTML utility

### localStorage Security

**Decision**: Only store highscore (numeric value), no sensitive data.

**Rationale**:

- Highscore is non-sensitive
- No user authentication data
- No personal information stored

## Browser Compatibility

**Decision**: Support modern browsers (last 2 versions of Chrome, Firefox, Safari, Edge).

**Rationale**:

- ES2020+ features used
- Modern React features
- localStorage widely supported
- Fetch API standard

**Polyfills**: Not required for target browsers.
