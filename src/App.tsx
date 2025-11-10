import { useEffect, useState, useCallback } from "react";
import CategoryList from "@/components/Category";
import QuestionCard from "@/components/QuestionCard";
import Scoreboard from "@/components/Scoreboard";
import Loader from "@/components/Loader";
import ErrorBoundary from "@/components/ErrorBoundary";
import { fetchCategories, fetchQuestions } from "@/services/api";
import { useQuiz } from "@/hooks/useQuiz";
import type { Category, Question, QuizView } from "@/types";
import { LucideCrown, LucideSwords, LucideTv } from "lucide-react";

function App() {
  const [view, setView] = useState<QuizView>("categories");
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(
    null
  );
  const [questions, setQuestions] = useState<Question[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loadingMessage, setLoadingMessage] = useState<string | null>(null);

  // Initialize quiz hook with questions (always call hook, React rule)
  const quiz = useQuiz(questions);

  // Get current highscore (from quiz hook or directly from localStorage)
  const displayHighscore = quiz.highscore?.score ?? 0;

  const loadCategories = useCallback(async () => {
    setError(null);
    setLoadingMessage("Loading categories...");
    setView("loading");
    try {
      const data = await fetchCategories();
      setCategories(data);
      setView("categories");
    } catch (e) {
      setError((e as Error).message || "Failed to load categories");
      setView("error");
    } finally {
      setLoadingMessage(null);
    }
  }, []);

  useEffect(() => {
    loadCategories();
  }, [loadCategories]);

  const onSelectCategory = async (cat: Category) => {
    // Clear previous questions first
    setQuestions([]);
    setSelectedCategory(cat);
    setError(null);
    setLoadingMessage("Fetching questions...");
    setView("loading");
    try {
      // Always fetch fresh questions from API
      const qs = await fetchQuestions(cat.id);
      setQuestions(qs);
      setView("quiz");
    } catch (e) {
      setError((e as Error).message || "Failed to load questions");
      setView("error");
    } finally {
      setLoadingMessage(null);
    }
  };

  const retry = () => {
    if (!categories.length) return loadCategories();
    if (selectedCategory) return onSelectCategory(selectedCategory);
    return loadCategories();
  };

  // Quiz View Component
  function QuizView() {
    const {
      currentQuestion,
      currentQuestionIndex,
      score,
      isQuizComplete,
      handleAnswerSelect,
    } = quiz;

    // When quiz completes, show results
    useEffect(() => {
      if (isQuizComplete && questions.length > 0) {
        setView("results");
      }
    }, [isQuizComplete]);

    if (!currentQuestion) {
      return <p>No questions available.</p>;
    }

    return (
      <section className="space-y-6">
        {/* Category and Score Header */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="bg-card py-2 font-mono text-md font-bold uppercase text-muted-foreground flex items-center">
            <LucideTv className="size-6 text-yellow-500" />
            <span className="text-foreground mt-1 pl-2">
              {selectedCategory?.name}
            </span>
          </div>
          <Scoreboard score={score} variant="inline" />
        </div>

        {/* Question Card */}
        <QuestionCard
          question={currentQuestion}
          questionNumber={currentQuestionIndex + 1}
          totalQuestions={questions.length}
          onAnswerSelect={handleAnswerSelect}
        />
      </section>
    );
  }

  // Results View Component
  function ResultsView() {
    const { score } = quiz;

    const handlePlayAgain = () => {
      // Clear quiz state first
      setQuestions([]);
      setSelectedCategory(null);
      setError(null);
      // Then navigate back
      setView("categories");
      // Reload categories to ensure fresh data
      loadCategories();
    };

    return (
      <section className="mx-auto max-w-2xl space-y-6">
        <Scoreboard score={score} variant="full" />

        <button
          onClick={handlePlayAgain}
          className="neubrutalism-border neubrutalism-shadow w-full bg-primary px-8 py-4 font-bold uppercase text-primary-foreground transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none"
        >
          Play Again
        </button>
      </section>
    );
  }

  return (
    <ErrorBoundary>
      <main className="min-h-screen bg-background p-4 text-foreground md:p-8">
        <div className="mx-auto max-w-6xl">
          <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <button
              onClick={() => {
                setView("categories");
                loadCategories();
              }}
              className="neubrutalism-border neubrutalism-shadow bg-primary px-6 py-3 text-3xl font-black uppercase tracking-tight text-primary-foreground transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none"
            >
              Quizzy
            </button>
            <div className="neubrutalism-border neubrutalism-shadow-sm flex items-center gap-2 bg-card px-4 py-2 font-mono text-sm font-bold">
              <span>
                <LucideCrown className="size-6 text-yellow-500" />
              </span>
              <span className="text-muted-foreground">HIGH:</span>
              <span className="text-foreground">{displayHighscore}</span>
            </div>
          </header>

          {view === "loading" && (
            <div className="py-20 text-center">
              <Loader label={loadingMessage ?? "Loading..."} />
            </div>
          )}

          {view === "error" && (
            <div
              className="mx-auto max-w-md space-y-4 py-20 text-center"
              role="alert"
              aria-live="assertive"
            >
              <div className="neubrutalism-border neubrutalism-shadow bg-destructive p-6">
                <p className="mb-2 text-2xl font-black">⚠️ Oops!</p>
                <p className="font-bold text-destructive-foreground">
                  {error?.includes("fetch") || error?.includes("network")
                    ? "Unable to connect to the quiz server. Please check your internet connection and try again."
                    : error?.includes("questions")
                    ? "We couldn't load questions for this category. Please try a different category or refresh the page."
                    : error ??
                      "Something unexpected happened. Please try again."}
                </p>
              </div>
              <button
                type="button"
                onClick={retry}
                className="neubrutalism-border neubrutalism-shadow bg-primary px-8 py-3 font-bold uppercase text-primary-foreground transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none"
                aria-label="Retry loading quiz data"
              >
                Try Again
              </button>
            </div>
          )}

          {view === "categories" && (
            <section>
              <h2 className="mb-6 flex items-center gap-2 text-2xl font-black uppercase tracking-tight">
                Pick Your Battle!{" "}
                <LucideSwords className="size-8 text-red-500" />
              </h2>
              <CategoryList
                categories={categories}
                onSelect={onSelectCategory}
              />
            </section>
          )}

          {view === "quiz" && questions.length > 0 && <QuizView />}

          {view === "results" && <ResultsView />}
        </div>
      </main>
    </ErrorBoundary>
  );
}

export default App;
