"use client";

import { HistoryEntry } from "@/lib/types";

interface HistoryScreenProps {
  entries: HistoryEntry[];
  onBack: () => void;
}

export default function HistoryScreen({ entries, onBack }: HistoryScreenProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return "Just now";
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
  };

  const getDifficultyColor = (
    difficulty: string
  ): { bg: string; border: string; text: string } => {
    switch (difficulty) {
      case "Beginner":
        return {
          bg: "bg-green-900/20",
          border: "border-green-500",
          text: "text-green-200",
        };
      case "Intermediate":
        return {
          bg: "bg-yellow-900/20",
          border: "border-yellow-500",
          text: "text-yellow-200",
        };
      case "Advanced":
        return {
          bg: "bg-red-900/20",
          border: "border-red-500",
          text: "text-red-200",
        };
      default:
        return {
          bg: "bg-slate-700",
          border: "border-slate-600",
          text: "text-slate-200",
        };
    }
  };

  const getScoreColor = (
    score: number,
    total: number
  ): { text: string; bg: string } => {
    const percentage = (score / total) * 100;
    if (percentage >= 80)
      return { text: "text-green-400", bg: "bg-green-900/20" };
    if (percentage >= 60)
      return { text: "text-yellow-400", bg: "bg-yellow-900/20" };
    return { text: "text-red-400", bg: "bg-red-900/20" };
  };

  const totalStats = {
    attempts: entries.length,
    totalCorrect: entries.reduce((sum, e) => sum + e.score, 0),
    totalQuestions: entries.reduce((sum, e) => sum + e.totalQuestions, 0),
  };

  const averageScore =
    totalStats.totalQuestions > 0
      ? Math.round(
          (totalStats.totalCorrect / totalStats.totalQuestions) * 100
        )
      : 0;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="animate-slide-in-top">
        <h2 className="text-4xl font-bold text-slate-100 mb-3">📚 Your Quiz History</h2>
        <p className="text-slate-400 text-lg">
          {entries.length === 0
            ? "No quizzes taken yet. Start with a fresh algorithm!"
            : `${entries.length} quiz${entries.length === 1 ? "" : "es"} completed — Keep learning!`}
        </p>
      </div>

      {/* Statistics Cards */}
      {entries.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 animate-slide-in-bottom">
          <div className="card-base rounded-2xl p-5 text-center hover-lift">
            <div className="text-sm text-slate-400 uppercase tracking-wider font-semibold mb-2">
              Total Attempts
            </div>
            <div className="text-4xl font-bold text-blue-400">{totalStats.attempts}</div>
          </div>
          <div className="card-base rounded-2xl p-5 text-center hover-lift">
            <div className="text-sm text-slate-400 uppercase tracking-wider font-semibold mb-2">
              Correct Answers
            </div>
            <div className="text-4xl font-bold text-green-400">
              {totalStats.totalCorrect}
            </div>
          </div>
          <div className="card-base rounded-2xl p-5 text-center hover-lift">
            <div className="text-sm text-slate-400 uppercase tracking-wider font-semibold mb-2">
              Total Questions
            </div>
            <div className="text-4xl font-bold text-cyan-400">
              {totalStats.totalQuestions}
            </div>
          </div>
          <div className="card-base rounded-2xl p-5 text-center hover-lift">
            <div className="text-sm text-slate-400 uppercase tracking-wider font-semibold mb-2">
              Average Score
            </div>
            <div className="text-4xl font-bold text-purple-400">{averageScore}%</div>
          </div>
        </div>
      )}

      {/* History Entries */}
      {entries.length === 0 ? (
        <div className="card-base rounded-2xl p-12 text-center animate-scale-in">
          <div className="text-6xl mb-4">📖</div>
          <p className="text-slate-100 text-xl font-semibold mb-2">No history yet</p>
          <p className="text-slate-400">
            Your quiz attempts will appear here
          </p>
        </div>
      ) : (
        <div className="space-y-3 animate-fade-in">
          {entries.map((entry, idx) => {
            const percentage = Math.round(
              (entry.score / entry.totalQuestions) * 100
            );
            const scoreColor = getScoreColor(entry.score, entry.totalQuestions);
            const diffColor = getDifficultyColor(entry.difficulty);

            return (
              <div
                key={entry.id}
                className="card-base rounded-2xl p-5 sm:p-6 hover-lift transition-all group"
                style={{ animationDelay: `${idx * 0.05}s` }}
              >
                <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                  {/* Left Content */}
                  <div className="flex-1 min-w-0">
                    {/* Time */}
                    <p className="text-xs text-slate-500 uppercase tracking-widest font-semibold mb-2">
                      {formatDate(entry.timestamp)}
                    </p>

                    {/* Code Snippet Preview */}
                    <p className="text-slate-300 text-sm mb-3 truncate font-mono bg-slate-900/30 px-3 py-2 rounded-lg border border-slate-700/50">
                      {entry.codeSnippet}
                    </p>

                    {/* Badges */}
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`text-xs font-semibold px-3 py-1.5 rounded-full border ${
                          diffColor.bg
                        } ${diffColor.border} ${diffColor.text}`}
                      >
                        {entry.difficulty === "Beginner" && "🌱"}{" "}
                        {entry.difficulty === "Intermediate" && "📈"}{" "}
                        {entry.difficulty === "Advanced" && "🚀"} {entry.difficulty}
                      </span>
                      <span className="text-xs text-slate-400 px-3 py-1.5 bg-slate-800/50 rounded-full border border-slate-700/50">
                        {entry.totalQuestions} questions
                      </span>
                    </div>
                  </div>

                  {/* Score */}
                  <div className={`text-right flex-shrink-0 p-4 rounded-xl ${scoreColor.bg}`}>
                    <p className={`text-3xl font-black ${scoreColor.text}`}>
                      {entry.score}/{entry.totalQuestions}
                    </p>
                    <p className="text-xs text-slate-400 mt-1">{percentage}%</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Back Button */}
      <div className="animate-slide-in-bottom" style={{ animationDelay: "0.2s" }}>
        <button
          onClick={onBack}
          className="w-full px-8 py-4 btn-secondary button-glow text-white font-bold rounded-xl transition-all text-lg flex items-center justify-center gap-2 group hover-lift"
        >
          <span className="group-hover:-translate-x-1 transition-transform">←</span>
          <span>Back to Quiz Input</span>
        </button>
      </div>
    </div>
  );
}
