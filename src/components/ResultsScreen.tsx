"use client";

import { MCQuestion } from "@/lib/types";

interface ResultsScreenProps {
  questions: MCQuestion[];
  userAnswers: number[];
  onTryAnother: () => void;
}

export default function ResultsScreen({
  questions,
  userAnswers,
  onTryAnother,
}: ResultsScreenProps) {
  const score = userAnswers.reduce((acc, answer, index) => {
    return acc + (answer === questions[index].correctIndex ? 1 : 0);
  }, 0);

  const percentage = Math.round((score / questions.length) * 100);

  const getScoreGradient = () => {
    if (percentage >= 90) return "from-green-500 to-emerald-500";
    if (percentage >= 80) return "from-blue-500 to-cyan-500";
    if (percentage >= 70) return "from-yellow-500 to-orange-500";
    if (percentage >= 60) return "from-orange-500 to-red-500";
    return "from-red-500 to-pink-500";
  };

  const getScoreMessage = () => {
    if (percentage >= 90)
      return { emoji: "🌟", title: "Outstanding!", text: "You're an algorithm expert!" };
    if (percentage >= 80)
      return { emoji: "🎉", title: "Excellent!", text: "Great understanding of this algorithm!" };
    if (percentage >= 70)
      return { emoji: "👍", title: "Good Job!", text: "You're on the right track!" };
    if (percentage >= 60)
      return { emoji: "📚", title: "Keep Going!", text: "Time to deepen your knowledge!" };
    return { emoji: "💪", title: "You Got This!", text: "Keep practicing, you'll nail it!" };
  };

  const scoreMessage = getScoreMessage();

  return (
    <div className="space-y-8">
      {/* Score Card */}
      <div
        className={`bg-gradient-to-br ${getScoreGradient()} rounded-3xl p-12 shadow-2xl animate-scale-in card-base border-0`}
      >
        <div className="text-center text-white">
          <div className="text-7xl font-black mb-4">{scoreMessage.emoji}</div>
          <div className="text-7xl font-black mb-2 text-opacity-90">
            {score}/{questions.length}
          </div>
          <div className="text-5xl font-bold mb-6 text-opacity-90">{percentage}%</div>
          <h2 className="text-4xl font-bold mb-3">{scoreMessage.title}</h2>
          <p className="text-xl text-opacity-90">{scoreMessage.text}</p>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-3 gap-4 animate-slide-in-bottom">
        <div className="card-base p-6 rounded-2xl text-center">
          <div className="text-4xl font-bold text-green-400">{score}</div>
          <div className="text-sm text-slate-400 mt-2">Correct</div>
        </div>
        <div className="card-base p-6 rounded-2xl text-center">
          <div className="text-4xl font-bold text-red-400">
            {questions.length - score}
          </div>
          <div className="text-sm text-slate-400 mt-2">Incorrect</div>
        </div>
        <div className="card-base p-6 rounded-2xl text-center">
          <div className="text-4xl font-bold text-blue-400">{percentage}%</div>
          <div className="text-sm text-slate-400 mt-2">Accuracy</div>
        </div>
      </div>

      {/* Review Section */}
      <div className="space-y-4 animate-slide-in-bottom" style={{ animationDelay: "0.2s" }}>
        <div className="flex items-center gap-3 mb-6">
          <h2 className="text-3xl font-bold text-slate-100">📝 Review & Learn</h2>
          <div className="flex-1 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full opacity-50" />
        </div>

        <div className="space-y-4">
          {questions.map((question, index) => {
            const userAnswer = userAnswers[index];
            const isCorrect = userAnswer === question.correctIndex;

            return (
              <div
                key={index}
                className={`card-base rounded-2xl p-6 hover-lift transition-all border-l-4 ${
                  isCorrect
                    ? "border-green-500 bg-gradient-to-r from-green-900/10 to-transparent"
                    : "border-red-500 bg-gradient-to-r from-red-900/10 to-transparent"
                }`}
              >
                {/* Question Header */}
                <div className="flex items-start gap-4 mb-4">
                  <div
                    className={`text-3xl font-bold w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                      isCorrect
                        ? "bg-green-500/30 text-green-300"
                        : "bg-red-500/30 text-red-300"
                    }`}
                  >
                    {isCorrect ? "✓" : "✗"}
                  </div>
                  <div className="flex-1">
                    <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold mb-1">
                      Question {index + 1}
                    </p>
                    <h3 className="text-lg font-bold text-slate-100">
                      {question.question}
                    </h3>
                  </div>
                </div>

                {/* Answer Comparison */}
                <div className="space-y-3 mb-4 pl-14">
                  <div>
                    <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold mb-2">
                      Your Answer
                    </p>
                    <div className={`p-3 rounded-lg border-l-4 ${
                      isCorrect
                        ? "bg-slate-900/50 border-green-500 text-slate-100"
                        : "bg-slate-900/50 border-red-500 text-slate-100"
                    }`}>
                      {userAnswer !== -1
                        ? question.options[userAnswer]
                        : "Not answered"}
                    </div>
                  </div>

                  {!isCorrect && (
                    <div>
                      <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold mb-2">
                        Correct Answer
                      </p>
                      <div className="p-3 rounded-lg bg-green-900/20 border-l-4 border-green-500 text-green-100">
                        {question.options[question.correctIndex]}
                      </div>
                    </div>
                  )}
                </div>

                {/* Explanation */}
                <div className="pl-14 pt-4 border-t border-slate-700/50">
                  <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold mb-2">
                    💡 Why?
                  </p>
                  <p className="text-slate-300 leading-relaxed text-sm">
                    {question.explanation}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Action Button */}
      <div className="animate-slide-in-bottom" style={{ animationDelay: "0.3s" }}>
        <button
          onClick={onTryAnother}
          className="w-full px-8 py-5 btn-primary button-glow text-white font-bold rounded-xl transition-all text-lg flex items-center justify-center gap-3 group"
        >
          <span className="group-hover:scale-110 transition-transform">🎯</span>
          <span>Try Another Algorithm</span>
          <span className="group-hover:translate-x-1 transition-transform">→</span>
        </button>
      </div>
    </div>
  );
}
