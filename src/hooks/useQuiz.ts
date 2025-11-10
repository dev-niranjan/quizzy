import { useState, useCallback, useEffect } from "react";
import type { Question, Answer, Score, Highscore } from "@/types";
import { getHighscore, setHighscore } from "@/utils/localStorage";

export function useQuiz(questions: Question[]) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [score, setScore] = useState<Score>({
    correct: 0,
    total: questions.length,
    percentage: 0,
  });
  const [highscore, setHighscoreState] = useState<Highscore | null>(() =>
    getHighscore()
  );

  // Reset quiz state when questions change (new quiz started)
  useEffect(() => {
    setCurrentQuestionIndex(0);
    setAnswers([]);
    setScore({
      correct: 0,
      total: questions.length,
      percentage: 0,
    });
  }, [questions.length]);

  const currentQuestion = questions[currentQuestionIndex];
  const isQuizComplete = currentQuestionIndex >= questions.length;

  // Update highscore when quiz completes
  useEffect(() => {
    if (isQuizComplete && questions.length > 0) {
      const currentHighscore = getHighscore();
      const currentScore = score.correct;

      // Check if this is a new highscore
      if (!currentHighscore || currentScore > currentHighscore.score) {
        const newHighscore: Highscore = {
          score: currentScore,
          date: new Date().toISOString(),
          category: questions[0]?.category,
        };
        setHighscore(newHighscore);
        setHighscoreState(newHighscore);
      }
    }
  }, [isQuizComplete, score.correct, questions]);

  const recordAnswer = useCallback(
    (selectedAnswer: string, isCorrect: boolean) => {
      const answer: Answer = {
        questionIndex: currentQuestionIndex,
        selectedAnswer,
        isCorrect,
        timestamp: Date.now(),
      };

      setAnswers((prev) => [...prev, answer]);

      // Update score
      if (isCorrect) {
        setScore((prev) => ({
          correct: prev.correct + 1,
          total: prev.total,
          percentage: Math.round(((prev.correct + 1) / prev.total) * 100),
        }));
      }
    },
    [currentQuestionIndex]
  );

  const nextQuestion = useCallback(() => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    } else {
      // Quiz completed
      setCurrentQuestionIndex(questions.length);
    }
  }, [currentQuestionIndex, questions.length]);

  const handleAnswerSelect = useCallback(
    (selectedAnswer: string, isCorrect: boolean) => {
      recordAnswer(selectedAnswer, isCorrect);
      nextQuestion();
    },
    [recordAnswer, nextQuestion]
  );

  const resetQuiz = useCallback(() => {
    setCurrentQuestionIndex(0);
    setAnswers([]);
    setScore({
      correct: 0,
      total: questions.length,
      percentage: 0,
    });
  }, [questions.length]);

  return {
    currentQuestion,
    currentQuestionIndex,
    answers,
    score,
    highscore,
    isQuizComplete,
    handleAnswerSelect,
    resetQuiz,
  };
}
