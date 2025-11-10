# Quick Start Guide: Quizzy Quiz Game

**Date**: 2025-11-08  
**Feature**: Quizzy Quiz Game  
**Plan**: [plan.md](plan.md)

## Prerequisites

- Node.js 18+ and npm/yarn/pnpm
- Modern web browser (Chrome, Firefox, Safari, Edge - last 2 versions)
- Internet connection (for API calls)

## Setup Instructions

### 1. Initialize Project

```bash
# Create new Vite + React project
npm create vite@latest quizzy -- --template react-ts

# Navigate to project directory
cd quizzy

# Install dependencies
npm install
```

### 2. Install Required Dependencies

```bash
# Install TailwindCSS and dependencies
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p

# Install shadcn/ui (follow official setup guide)
npx shadcn-ui@latest init

# Install Radix UI primitives (if not included with shadcn)
npm install @radix-ui/react-slot
```

### 3. Configure TailwindCSS

Update `tailwind.config.js`:

```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class", // Enable class-based dark mode
  theme: {
    extend: {},
  },
  plugins: [],
};
```

### 4. Project Structure

Create the following directory structure:

```
src/
├── components/
│   ├── App.tsx
│   ├── Category.tsx
│   ├── QuestionCard.tsx
│   ├── Scoreboard.tsx
│   ├── Loader.tsx
│   └── ErrorBoundary.tsx
├── hooks/
│   ├── useQuiz.ts
│   ├── useTheme.ts
│   └── useTimer.ts
├── services/
│   └── api.ts
├── utils/
│   ├── localStorage.ts
│   └── helpers.ts
└── types/
    └── index.ts
```

### 5. Development Server

```bash
# Start development server
npm run dev

# Application will be available at http://localhost:5173
```

## Quick Implementation Checklist

### Phase 1: Basic Setup

- [ ] Create project structure
- [ ] Set up TailwindCSS
- [ ] Configure shadcn/ui
- [ ] Create type definitions

### Phase 2: API Integration

- [ ] Implement `api.ts` service
- [ ] Add category fetching
- [ ] Add question fetching
- [ ] Implement error handling
- [ ] Add retry logic

### Phase 3: Core Components

- [ ] Implement `Category` component
- [ ] Implement `QuestionCard` component
- [ ] Implement `Scoreboard` component
- [ ] Implement `Loader` component
- [ ] Implement `ErrorBoundary` component

### Phase 4: State Management

- [ ] Create `useQuiz` hook
- [ ] Create `useTheme` hook
- [ ] Create `useTimer` hook
- [ ] Implement App component state

### Phase 5: Features

- [ ] Category selection flow
- [ ] Question display and answering
- [ ] Score tracking
- [ ] Results screen
- [ ] Play again functionality
- [ ] Highscore persistence
- [ ] Theme toggle
- [ ] Question timer

### Phase 6: Polish

- [ ] Add animations
- [ ] Improve error messages
- [ ] Accessibility improvements
- [ ] Responsive design testing
- [ ] Performance optimization

## Key Implementation Notes

### API Integration

```typescript
// Example API service structure
// src/services/api.ts

const API_BASE = "https://opentdb.com";

export async function fetchCategories() {
  const response = await fetch(`${API_BASE}/api_category.php`);
  const data = await response.json();
  return data.trivia_categories;
}

export async function fetchQuestions(categoryId: number) {
  const response = await fetch(
    `${API_BASE}/api.php?amount=10&category=${categoryId}&type=multiple`
  );
  const data = await response.json();
  if (data.response_code !== 0) {
    throw new Error("Failed to fetch questions");
  }
  return data.results;
}
```

### State Management Pattern

```typescript
// Example useQuiz hook structure
// src/hooks/useQuiz.ts

export function useQuiz() {
  const [state, setState] = useState<QuizState>(initialState);

  const selectCategory = (category: Category) => {
    // Implementation
  };

  const answerQuestion = (answer: string) => {
    // Implementation
  };

  return { state, selectCategory, answerQuestion };
}
```

### Theme Toggle

```typescript
// Example useTheme hook structure
// src/hooks/useTheme.ts

export function useTheme() {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    document.documentElement.classList.toggle("dark", newTheme === "dark");
    localStorage.setItem("quizzy-theme", newTheme);
  };

  return { theme, toggleTheme };
}
```

## Testing the Implementation

### Manual Testing Checklist

1. **Category Selection**:

   - [ ] Categories load on app start
   - [ ] Categories display in card format
   - [ ] Clicking category triggers question fetch

2. **Question Flow**:

   - [ ] Questions display one at a time
   - [ ] Four answer options shown
   - [ ] Answer selection highlights correct/incorrect
   - [ ] Score updates correctly
   - [ ] Next question appears after answer

3. **Results**:

   - [ ] Final score displayed after 10 questions
   - [ ] "Play Again" button works
   - [ ] Returns to category selection

4. **Highscore**:

   - [ ] Highscore displays in top right
   - [ ] Highscore updates when new record set
   - [ ] Highscore persists after page refresh

5. **Theme Toggle**:

   - [ ] Theme toggle in top right
   - [ ] Toggle switches between light/dark
   - [ ] Preference persists after refresh

6. **Error Handling**:

   - [ ] Network errors show error message
   - [ ] Retry button works
   - [ ] Loading states display correctly

7. **Accessibility**:

   - [ ] Keyboard navigation works
   - [ ] Screen reader compatible
   - [ ] Focus indicators visible

8. **Responsive Design**:
   - [ ] Works on mobile devices
   - [ ] Works on desktop
   - [ ] Layout adapts to screen size

## Common Issues and Solutions

### Issue: API CORS Errors

**Solution**: Open Trivia DB API supports CORS, but if issues occur, check browser console for specific errors.

### Issue: HTML Entities Not Decoding

**Solution**: Use `DOMParser` or a utility function to decode HTML entities:

```typescript
function decodeHTML(html: string): string {
  const txt = document.createElement("textarea");
  txt.innerHTML = html;
  return txt.value;
}
```

### Issue: localStorage Not Working

**Solution**: Wrap localStorage operations in try-catch and provide fallback:

```typescript
try {
  localStorage.setItem(key, value);
} catch (e) {
  console.warn("localStorage not available");
}
```

### Issue: Timer Not Updating

**Solution**: Ensure `useEffect` cleanup function clears interval:

```typescript
useEffect(() => {
  const interval = setInterval(() => {
    // Update timer
  }, 1000);
  return () => clearInterval(interval);
}, [dependencies]);
```

## Next Steps

After completing the quick start:

1. Review the [plan.md](plan.md) for detailed architecture
2. Check [data-model.md](data-model.md) for entity definitions
3. Review [contracts/api.md](contracts/api.md) for API specifications
4. Proceed to `/speckit.tasks` to generate implementation tasks

## Resources

- [Open Trivia DB API Documentation](https://opentdb.com/api_config.php)
- [React Documentation](https://react.dev)
- [TailwindCSS Documentation](https://tailwindcss.com/docs)
- [shadcn/ui Documentation](https://ui.shadcn.com)
- [Vite Documentation](https://vitejs.dev)
