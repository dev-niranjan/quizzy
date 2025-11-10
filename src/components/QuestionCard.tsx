import { useState, useEffect } from "react";
import type { Question } from "@/types";
import { decodeHtmlEntities, shuffleArray } from "@/utils/helpers";

type QuestionCardProps = {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  onAnswerSelect: (answer: string, isCorrect: boolean) => void;
};

export default function QuestionCard({
  question,
  questionNumber,
  totalQuestions,
  onAnswerSelect,
}: QuestionCardProps) {
  const [shuffledAnswers, setShuffledAnswers] = useState<string[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);

  // Shuffle answers when question changes
  useEffect(() => {
    const allAnswers = [question.correct_answer, ...question.incorrect_answers];
    setShuffledAnswers(shuffleArray(allAnswers));
    setSelectedAnswer(null);
    setShowFeedback(false);
  }, [question]);

  const handleAnswerClick = (answer: string) => {
    if (selectedAnswer !== null) return; // Prevent multiple selections

    setSelectedAnswer(answer);
    setShowFeedback(true);

    const isCorrect = answer === question.correct_answer;

    // Delay moving to next question to show feedback
    setTimeout(() => {
      onAnswerSelect(answer, isCorrect);
    }, 1500);
  };

  const getAnswerClassName = (answer: string) => {
    const baseClasses =
      "neubrutalism-border w-full p-4 text-left font-bold transition-all relative";

    if (!showFeedback) {
      // Each option gets a different pastel color before selection
      const colorIndex = shuffledAnswers.indexOf(answer) % 4;
      const colors = [
        "bg-[#FFE5B4]", // Peach
        "bg-[#E0BBE4]", // Lavender
        "bg-[#BFEFFF]", // Light blue
        "bg-[#C1FFC1]", // Light green
      ];
      return `${baseClasses} ${colors[colorIndex]} text-black hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-none cursor-pointer neubrutalism-shadow`;
    }

    // Show feedback after selection
    if (answer === question.correct_answer) {
      return `${baseClasses} bg-[#90EE90] text-black border-green-700`;
    }

    if (answer === selectedAnswer && answer !== question.correct_answer) {
      return `${baseClasses} bg-[#FFB6B9] text-black border-red-700`;
    }

    return `${baseClasses} bg-muted text-muted-foreground opacity-40`;
  };

  return (
    <div className="space-y-6">
      {/* Question number indicator */}
      <div className="bg-secondary py-2 font-mono text-sm font-bold uppercase text-secondary-foreground">
        Question {questionNumber} of {totalQuestions}
      </div>

      {/* Question text */}
      <h2 className="text-2xl font-bold leading-relaxed pb-6">
        {decodeHtmlEntities(question.question)}
      </h2>

      {/* Answer options */}
      <div className="grid gap-10">
        {shuffledAnswers.map((answer, index) => (
          <button
            key={`${answer}-${index}`}
            onClick={() => handleAnswerClick(answer)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                handleAnswerClick(answer);
              }
            }}
            disabled={selectedAnswer !== null}
            className={getAnswerClassName(answer)}
            aria-label={`Answer option ${String.fromCharCode(
              65 + index
            )}: ${decodeHtmlEntities(answer)}`}
            aria-disabled={selectedAnswer !== null}
            tabIndex={selectedAnswer !== null ? -1 : 0}
          >
            <span className="mr-3 text-sm font-black opacity-50">
              {String.fromCharCode(65 + index)}.
            </span>
            {decodeHtmlEntities(answer)}
          </button>
        ))}
      </div>

      {/* Feedback message */}
      {showFeedback && (
        <div
          className={`neubrutalism-border neubrutalism-shadow p-4 text-center text-xl font-black uppercase ${
            selectedAnswer === question.correct_answer
              ? "bg-[#90EE90] text-green-900 border-4 border-green-700"
              : "bg-[#FFB6B9] text-red-900 border-4 border-red-700"
          }`}
        >
          {selectedAnswer === question.correct_answer
            ? "✓ Correct!"
            : "✗ Wrong Answer!"}
        </div>
      )}
    </div>
  );
}
