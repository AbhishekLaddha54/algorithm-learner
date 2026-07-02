"use client";

import { useState } from "react";
import { MCQuestion } from "@/lib/types";

interface QuizScreenProps {
  questions: MCQuestion[];
  onSubmit: (answers: number[]) => void;
}

export default function QuizScreen({ questions, onSubmit }: QuizScreenProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<number[]>(
    new Array(questions.length).fill(-1)
  );
  const [showExplanation, setShowExplanation] = useState(false);

  const currentQuestion = questions[currentQuestionIndex];
  const currentAnswer = answers[currentQuestionIndex];
  const isAnswered = currentAnswer !== -1;
  const isCorrect = isAnswered && currentAnswer === currentQuestion.correctIndex;

  const handleSelectOption = (optionIndex: number) => {
    if (isAnswered) return;

    const newAnswers = [...answers];
    newAnswers[currentQuestionIndex] = optionIndex;
    setAnswers(newAnswers);
    setShowExplanation(true);
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setShowExplanation(false);
    } else {
      onSubmit(answers);
    }
  };

  const allQuestionsAnswered = answers.every((a) => a !== -1);
  const answeredCount = answers.filter((a) => a !== -1).length;
  const progressPercentage = ((currentQuestionIndex + 1) / questions.length) * 100;

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Progress Section */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <div>
            <div className="text-sm font-semibold text-slate-400 uppercase tracking-wider">
              Progress
            </div>
            <div className="text-4xl font-bold text-slate-100 mt-1">
              {currentQuestionIndex + 1}
              <span className="text-lg text-slate-400">/{questions.length}</span>
            </div>
          </div>
          <div className="text-right">
            <div className="text-sm font-semibold text-slate-400 uppercase tracking-wider">
              Answered
            </div>
            <div className="text-4xl font-bold text-cyan-400 mt-1">
              {answeredCount}
            </div>
          </div>
        </div>

        {/* Animated Progress Bar */}
        <div className="h-3 bg-slate-800/50 rounded-full overflow-hidden border border-slate-700/50">
          <div
            className="progress-fill h-full"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
      </div>

      {/* Question Card */}
      <div className="card-base p-8 rounded-3xl animate-scale-in">
        {/* Question Number and Text */}
        <div className="mb-8">
          <span className="inline-block px-4 py-2 rounded-full bg-blue-500/20 text-blue-200 text-sm font-semibold mb-4">
            Question {currentQuestionIndex + 1} of {questions.length}
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-100 leading-relaxed">
            {currentQuestion.question}
          </h2>
        </div>

        {/* Options */}
        <div className="space-y-3 mb-8">
          {currentQuestion.options.map((option, index) => {
            const isSelected = currentAnswer === index;
            const isCorrectOption = index === currentQuestion.correctIndex;
            let borderColor = "border-slate-600";
            let bgColor = "bg-slate-900/30";
            let textColor = "text-slate-100";

            if (isAnswered) {
              if (isSelected) {
                if (isCorrect) {
                  borderColor = "border-green-500";
                  bgColor = "bg-green-900/20";
                } else {
                  borderColor = "border-red-500";
                  bgColor = "bg-red-900/20";
                }
              } else if (isCorrectOption) {
                borderColor = "border-green-500";
                bgColor = "bg-green-900/20";
              }
            }

            return (
              <button
                key={index}
                onClick={() => handleSelectOption(index)}
                disabled={isAnswered}
                className={`w-full p-5 rounded-2xl border-2 transition-all text-left hover-lift ${
                  isAnswered ? "cursor-default" : ""
                } ${borderColor} ${bgColor} ${textColor} group relative overflow-hidden`}
              >
                <div className="flex items-start gap-4 relative z-10">
                  <div
                    className={`w-7 h-7 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-0.5 font-bold transition-all ${
                      isSelected
                        ? isCorrect
                          ? "bg-green-500 border-green-500 text-white"
                          : "bg-red-500 border-red-500 text-white"
                        : isAnswered && isCorrectOption
                        ? "bg-green-500 border-green-500 text-white"
                        : "border-slate-500 group-hover:border-slate-300"
                    }`}
                  >
                    {isSelected && (isCorrect ? "✓" : "✗")}
                    {isAnswered && !isSelected && isCorrectOption && "✓"}
                    {!isAnswered && !isSelected && (
                      <span className="text-slate-500 text-sm">{String.fromCharCode(65 + index)}</span>
                    )}
                  </div>
                  <span className="text-lg leading-relaxed">{option}</span>
                </div>
                {!isAnswered && (
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity" style={{
                    background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.1), transparent)'
                  }} />
                )}
              </button>
            );
          })}
        </div>

        {/* Explanation */}
        {showExplanation && isAnswered && (
          <div
            className={`p-6 rounded-2xl border-l-4 animate-slide-in-bottom ${
              isCorrect
                ? "glass-effect border-green-500 bg-gradient-to-r from-green-900/20 to-green-900/10"
                : "glass-effect border-red-500 bg-gradient-to-r from-red-900/20 to-red-900/10"
            }`}
          >
            <div className="flex items-start gap-3 mb-3">
              <span className={`text-2xl ${isCorrect ? "animate-bounce-subtle" : ""}`}>
                {isCorrect ? "✨" : "💡"}
              </span>
              <p
                className={`font-bold text-lg ${
                  isCorrect ? "text-green-200" : "text-red-200"
                }`}
              >
                {isCorrect ? "Correct! Amazing!" : "Incorrect, but here's why"}
              </p>
            </div>
            <p className={`${isCorrect ? "text-green-100" : "text-red-100"} text-base leading-relaxed`}>
              {currentQuestion.explanation}
            </p>
          </div>
        )}
      </div>

      {/* Navigation */}
      <div className="flex gap-4 animate-slide-in-bottom">
        <button
          onClick={handleNext}
          disabled={!isAnswered}
          className="flex-1 px-8 py-4 btn-primary button-glow text-white font-bold rounded-xl transition-all disabled:cursor-not-allowed disabled:opacity-50 text-lg flex items-center justify-center gap-2 group"
        >
          {currentQuestionIndex === questions.length - 1 ? (
            <>
              <span className="group-hover:scale-110 transition-transform">🏁</span>
              <span>Submit Quiz</span>
            </>
          ) : (
            <>
              <span>Next Question</span>
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </>
          )}
        </button>
      </div>

      {/* Question Navigation Dots */}
      {questions.length <= 15 && (
        <div className="glass-effect rounded-2xl p-6">
          <p className="text-xs text-slate-400 uppercase tracking-widest font-semibold mb-4">
            Jump to Question
          </p>
          <div className="flex flex-wrap gap-2">
            {questions.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  if (!isAnswered || currentQuestionIndex === index) {
                    setCurrentQuestionIndex(index);
                    setShowExplanation(false);
                  }
                }}
                disabled={answers[index] === -1 && currentQuestionIndex !== index}
                className={`w-10 h-10 rounded-lg text-sm font-bold transition-all hover-lift disabled:opacity-50 disabled:cursor-not-allowed ${
                  currentQuestionIndex === index
                    ? "bg-gradient-to-br from-blue-500 to-cyan-500 text-white ring-2 ring-blue-400"
                    : answers[index] !== -1
                    ? answers[index] === questions[index].correctIndex
                      ? "bg-green-500/80 text-white"
                      : "bg-red-500/80 text-white"
                    : "bg-slate-700 text-slate-400"
                }`}
              >
                {index + 1}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
