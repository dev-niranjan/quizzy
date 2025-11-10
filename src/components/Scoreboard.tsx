import type { Score } from "@/types";

type ScoreboardProps = {
  score: Score;
  variant?: "inline" | "full";
};

export default function Scoreboard({
  score,
  variant = "inline",
}: ScoreboardProps) {
  if (variant === "inline") {
    return (
      <div
        className={`neubrutalism-border neubrutalism-shadow-sm bg-accent px-4 py-2 font-mono text-sm font-bold text-accent-foreground`}
      >
        <span className="text-sm">SCORE:</span>{" "}
        <span className="text-lg">{score.correct}</span>
        <span className="text-sm">/{score.total}</span>
      </div>
    );
  }

  // Full results view
  return (
    <div className="space-y-6 text-center">
      <div className="neubrutalism-border neubrutalism-shadow bg-amber-100 p-8">
        <h2 className="mb-4 text-3xl font-black uppercase tracking-tight text-primary-foreground">
          Quiz Complete!
        </h2>
        <div className="space-y-2">
          <p className="text-6xl font-black text-primary-foreground">
            {score.correct}/{score.total}
          </p>
        </div>
      </div>

      <div className="bg-card p-6">
        <p className="text-2xl font-bold">
          {score.percentage >= 80
            ? "🎉 Excellent Work!"
            : score.percentage >= 60
            ? "👍 Good Job!"
            : score.percentage >= 40
            ? "📚 Keep Learning!"
            : "💪 Try Again!"}
        </p>
      </div>
    </div>
  );
}
