"use client";

import { useState, useEffect } from "react";
import InputScreen from "@/components/InputScreen";
import QuizScreen from "@/components/QuizScreen";
import ResultsScreen from "@/components/ResultsScreen";
import HistoryScreen from "@/components/HistoryScreen";
import { MCQuestion, Difficulty, QuestionCount, HistoryEntry } from "@/lib/types";

type Screen = "input" | "quiz" | "results" | "history";

interface QuizState {
  questions: MCQuestion[];
  codeSnippet: string;
  difficulty: Difficulty;
}

export default function HomePage() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("input");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [quizState, setQuizState] = useState<QuizState | null>(null);
  const [answers, setAnswers] = useState<number[]>([]);
  const [history, setHistory] = useState<HistoryEntry[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem("quiz_history");
    if (stored) {
      try {
        setHistory(JSON.parse(stored));
      } catch (e) {
        console.error("Failed to load history:", e);
      }
    }
  }, []);

  const handleGenerateQuiz = async (
    code: string,
    difficulty: Difficulty,
    questionCount: QuestionCount
  ) => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/generate-quiz", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          code,
          difficulty,
          questionCount,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to generate quiz");
      }

      const data = await response.json();
      if (!data.success || !data.questions) {
        throw new Error("Invalid response from server");
      }

      setQuizState({
        questions: data.questions,
        codeSnippet: code,
        difficulty,
      });
      setAnswers(new Array(data.questions.length).fill(-1));
      setCurrentScreen("quiz");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "An unexpected error occurred"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitAnswers = (userAnswers: number[]) => {
    if (!quizState) return;

    let score = 0;
    userAnswers.forEach((answer, index) => {
      if (answer === quizState.questions[index].correctIndex) {
        score++;
      }
    });

    const newEntry: HistoryEntry = {
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
      codeSnippet: quizState.codeSnippet.substring(0, 100),
      difficulty: quizState.difficulty,
      score,
      totalQuestions: quizState.questions.length,
    };

    const updatedHistory = [newEntry, ...history];
    setHistory(updatedHistory);
    localStorage.setItem("quiz_history", JSON.stringify(updatedHistory));

    setAnswers(userAnswers);
    setCurrentScreen("results");
  };

  const handleBackToInput = () => {
    setCurrentScreen("input");
    setQuizState(null);
    setAnswers([]);
  };

  const handleViewHistory = () => {
    setCurrentScreen("history");
  };

  const handleBackFromHistory = () => {
    setCurrentScreen("input");
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 overflow-hidden">
      {/* Animated background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "2s" }} />
      </div>

      <main className="relative min-h-screen py-8 px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-start mb-12 animate-slide-in-top">
            <div className="flex-1">
              <h1 className="text-5xl sm:text-6xl font-bold mb-3">
                <span className="gradient-text">Algorithm MCQ</span>
                <br />
                <span className="text-slate-100">Self-Evaluator</span>
              </h1>
              <p className="text-slate-400 text-lg max-w-xl">
                Master algorithms through AI-generated quizzes. Test your understanding with instant feedback and detailed explanations.
              </p>
            </div>
            
            <div className="flex gap-3 flex-shrink-0">
              {currentScreen === "input" && (
                <button
                  onClick={handleViewHistory}
                  className="px-6 py-3 btn-secondary rounded-xl font-semibold hover-lift flex items-center gap-2"
                >
                  <span>📚</span>
                  <span className="hidden sm:inline">History</span>
                </button>
              )}
              {currentScreen !== "input" && (
                <button
                  onClick={currentScreen === "history" ? handleBackFromHistory : handleBackToInput}
                  className="px-6 py-3 btn-secondary rounded-xl font-semibold hover-lift flex items-center gap-2"
                >
                  <span>←</span>
                  <span className="hidden sm:inline">Back</span>
                </button>
              )}
            </div>
          </div>

          {/* Error Alert */}
          {error && (
            <div className="mb-8 animate-slide-in-top">
              <div className="glass-effect border-l-4 border-red-500 p-5 rounded-xl">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3 flex-1">
                    <span className="text-2xl mt-0.5">⚠️</span>
                    <div>
                      <p className="font-bold text-red-200 text-lg mb-1">Error</p>
                      <p className="text-red-100 text-sm">{error}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setError(null)}
                    className="text-slate-400 hover:text-slate-200 transition-colors text-xl"
                  >
                    ×
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Content */}
          <div className="animate-fade-in">
            {currentScreen === "input" && (
              <InputScreen
                onGenerateQuiz={handleGenerateQuiz}
                loading={loading}
              />
            )}

            {currentScreen === "quiz" && quizState && (
              <QuizScreen
                questions={quizState.questions}
                onSubmit={handleSubmitAnswers}
              />
            )}

            {currentScreen === "results" && quizState && (
              <ResultsScreen
                questions={quizState.questions}
                userAnswers={answers}
                onTryAnother={handleBackToInput}
              />
            )}

            {currentScreen === "history" && (
              <HistoryScreen
                entries={history}
                onBack={handleBackFromHistory}
              />
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
