"use client";

import { useState } from "react";
import { Difficulty, QuestionCount } from "@/lib/types";

interface InputScreenProps {
  onGenerateQuiz: (
    code: string,
    difficulty: Difficulty,
    questionCount: QuestionCount
  ) => void;
  loading: boolean;
}

export default function InputScreen({
  onGenerateQuiz,
  loading,
}: InputScreenProps) {
  const [code, setCode] = useState("");
  const [difficulty, setDifficulty] = useState<Difficulty>("Intermediate");
  const [questionCount, setQuestionCount] = useState<QuestionCount>(5);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim()) {
      alert("Please enter a code snippet or algorithm description");
      return;
    }
    onGenerateQuiz(code, difficulty, questionCount);
  };

  const difficultyOptions: { value: Difficulty; label: string; icon: string; description: string }[] = [
    {
      value: "Beginner",
      label: "Beginner",
      icon: "🌱",
      description: "Basic concepts and simple algorithms",
    },
    {
      value: "Intermediate",
      label: "Intermediate",
      icon: "📈",
      description: "Complex logic and edge cases",
    },
    {
      value: "Advanced",
      label: "Advanced",
      icon: "🚀",
      description: "Optimization and tricky scenarios",
    },
  ];

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Code Input Section */}
      <div className="animate-slide-in-bottom" style={{ animationDelay: "0.1s" }}>
        <div className="mb-4">
          <label className="block text-xl font-bold text-slate-100 mb-3">
            🔧 Paste Your Algorithm
          </label>
          <p className="text-slate-400 text-sm">
            Share a code snippet or describe an algorithm you want to master
          </p>
        </div>
        <textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="def binary_search(arr, target):&#10;    left, right = 0, len(arr) - 1&#10;    ..."
          disabled={loading}
          className="w-full h-64 p-6 bg-slate-900/50 border border-slate-700/50 rounded-2xl text-slate-100 placeholder-slate-500/50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none disabled:opacity-50 disabled:cursor-not-allowed font-mono text-sm leading-relaxed glow-border transition-all"
        />
      </div>

      {/* Settings Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Difficulty Selection */}
        <div className="animate-slide-in-left" style={{ animationDelay: "0.2s" }}>
          <label className="block text-xl font-bold text-slate-100 mb-4">
            📊 Difficulty Level
          </label>
          <div className="space-y-3">
            {difficultyOptions.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => setDifficulty(option.value)}
                disabled={loading}
                className={`w-full p-4 rounded-xl transition-all text-left hover-lift disabled:cursor-not-allowed disabled:opacity-50 ${
                  difficulty === option.value
                    ? "glow-border bg-gradient-to-r from-blue-900/40 to-cyan-900/40 border-blue-500/50"
                    : "card-base hover:border-slate-600"
                }`}
              >
                <div className="flex items-center gap-3 mb-1">
                  <span className="text-2xl">{option.icon}</span>
                  <span className="font-bold text-lg">{option.label}</span>
                </div>
                <p className="text-sm text-slate-400 ml-11">{option.description}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Question Count Selection */}
        <div className="animate-slide-in-right" style={{ animationDelay: "0.2s" }}>
          <label className="block text-xl font-bold text-slate-100 mb-4">
            ❓ Number of Questions
          </label>
          <div className="grid grid-cols-2 gap-3">
            {[3, 5, 8, 10].map((num) => (
              <button
                key={num}
                type="button"
                onClick={() => setQuestionCount(num as QuestionCount)}
                disabled={loading}
                className={`p-4 rounded-xl font-semibold transition-all text-center hover-lift disabled:cursor-not-allowed disabled:opacity-50 ${
                  questionCount === num
                    ? "glow-border bg-gradient-to-r from-blue-900/40 to-cyan-900/40 border-blue-500/50"
                    : "card-base hover:border-slate-600"
                }`}
              >
                <div className="text-3xl font-bold mb-1">{num}</div>
                <div className="text-xs text-slate-400">Question{num > 1 ? "s" : ""}</div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Submit Button */}
      <div className="animate-slide-in-bottom" style={{ animationDelay: "0.3s" }}>
        <button
          type="submit"
          disabled={loading || !code.trim()}
          className="w-full px-8 py-4 btn-primary button-glow text-white font-bold rounded-xl transition-all disabled:cursor-not-allowed disabled:opacity-50 flex items-center justify-center gap-3 text-lg group"
        >
          {loading ? (
            <>
              <div className="w-5 h-5 border-3 border-white/30 border-t-white rounded-full animate-spin" />
              <span>Generating Your Quiz...</span>
            </>
          ) : (
            <>
              <span className="group-hover:scale-110 transition-transform">🎯</span>
              <span>Generate Quiz</span>
            </>
          )}
        </button>
      </div>

      {/* Tips Section */}
      <div className="animate-slide-in-bottom" style={{ animationDelay: "0.4s" }}>
        <div className="glass-effect rounded-2xl p-6 border-l-4 border-cyan-500">
          <div className="flex items-start gap-4">
            <span className="text-3xl">💡</span>
            <div className="flex-1">
              <p className="font-bold text-slate-100 text-lg mb-3">Pro Tips</p>
              <ul className="space-y-2 text-slate-300 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-cyan-400 font-bold mt-0.5">→</span>
                  <span>Paste complete functions or algorithms for the best results</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-400 font-bold mt-0.5">→</span>
                  <span>Higher difficulty means trickier distractors and edge cases</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-400 font-bold mt-0.5">→</span>
                  <span>Questions test understanding, not syntax knowledge</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-400 font-bold mt-0.5">→</span>
                  <span>Your answers are locked once selected for better learning</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}
