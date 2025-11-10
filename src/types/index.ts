// Core entities and app state types

export type Category = {
  id: number;
  name: string;
};

export type Question = {
  category: string;
  type: "multiple";
  difficulty: "easy" | "medium" | "hard";
  question: string; // May contain HTML entities
  correct_answer: string;
  incorrect_answers: [string, string, string];
};

export type Answer = {
  questionIndex: number; // 0-9
  selectedAnswer: string;
  isCorrect: boolean;
  timestamp: number; // ms since epoch
};

export type Score = {
  correct: number; // 0-10
  total: number; // always 10
  percentage: number; // 0-100
};

export type Highscore = {
  score: number; // 0-10
  date: string; // ISO date string
  category?: string; // optional
};

export type QuizView = "categories" | "loading" | "quiz" | "results" | "error";

export type QuizState = {
  currentView: QuizView;
  selectedCategory: Category | null;
  questions: Question[];
  currentQuestionIndex: number;
  answers: Answer[];
  score: Score;
  highscore: Highscore | null;
  error: Error | null;
  loading: boolean;
};

export type Theme = "light" | "dark";

export type ThemeState = {
  theme: Theme;
  systemPreference: Theme;
};

export type TimerState = {
  timeRemaining: number; // seconds
  isActive: boolean;
  duration: number; // seconds
};
