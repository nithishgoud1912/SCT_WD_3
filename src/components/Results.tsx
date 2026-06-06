"use client";

import React, { useEffect, useState } from "react";
import { QuizResult, UserAnswer } from "@/types/quiz";
import { QUIZ_QUESTIONS } from "@/data/questions";

interface ResultsProps {
  result: QuizResult;
  onRestart: () => void;
}

function ScoreRing({ percentage }: { percentage: number }) {
  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  const [offset, setOffset] = useState(circumference);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setOffset(circumference * (1 - percentage / 100));
    }, 300);
    return () => clearTimeout(timeout);
  }, [percentage, circumference]);

  const color =
    percentage >= 80
      ? "#10b981"
      : percentage >= 60
      ? "#8b5cf6"
      : percentage >= 40
      ? "#f59e0b"
      : "#ef4444";

  const label =
    percentage >= 80
      ? "Excellent! 🏆"
      : percentage >= 60
      ? "Good Job! ⭐"
      : percentage >= 40
      ? "Keep Going! 💪"
      : "Keep Practicing! 📚";

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative" style={{ width: 180, height: 180 }}>
        <svg width="180" height="180" viewBox="0 0 180 180">
          <circle
            cx="90"
            cy="90"
            r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="10"
          />
          <circle
            cx="90"
            cy="90"
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            style={{
              transform: "rotate(-90deg)",
              transformOrigin: "center",
              transition: "stroke-dashoffset 1.5s cubic-bezier(0.4,0,0.2,1), stroke 0.5s ease",
              filter: `drop-shadow(0 0 8px ${color}60)`,
            }}
          />
        </svg>
        <div
          className="absolute inset-0 flex flex-col items-center justify-center"
        >
          <span
            className="text-4xl font-black"
            style={{ color, fontFamily: "'Space Grotesk', sans-serif" }}
          >
            {Math.round(percentage)}%
          </span>
        </div>
      </div>
      <p
        className="text-lg font-semibold"
        style={{ color: "var(--text-primary)", fontFamily: "'Space Grotesk', sans-serif" }}
      >
        {label}
      </p>
    </div>
  );
}

function AnswerReview({ answers }: { answers: UserAnswer[] }) {
  return (
    <div className="flex flex-col gap-3 mt-6">
      <h3
        className="text-base font-semibold mb-2"
        style={{ color: "var(--text-secondary)" }}
      >
        Answer Breakdown
      </h3>
      {answers.map((ans, i) => {
        const q = QUIZ_QUESTIONS.find((q) => q.id === ans.questionId);
        if (!q) return null;

        return (
          <div
            key={ans.questionId}
            className={`rounded-2xl px-5 py-4 flex items-start gap-4 opacity-0-init animate-fadeInUp`}
            style={{
              animationDelay: `${i * 0.06}s`,
              background: ans.isCorrect
                ? "rgba(16,185,129,0.06)"
                : "rgba(239,68,68,0.06)",
              border: `1.5px solid ${
                ans.isCorrect
                  ? "rgba(16,185,129,0.25)"
                  : "rgba(239,68,68,0.25)"
              }`,
            }}
          >
            <div
              className="rounded-xl w-9 h-9 flex items-center justify-center text-sm font-bold flex-shrink-0"
              style={{
                background: ans.isCorrect
                  ? "rgba(16,185,129,0.2)"
                  : "rgba(239,68,68,0.2)",
                color: ans.isCorrect ? "#10b981" : "#ef4444",
              }}
            >
              {ans.isCorrect ? "✓" : "✗"}
            </div>
            <div className="flex-1 min-w-0">
              <p
                className="text-sm font-medium leading-snug mb-1"
                style={{ color: "var(--text-primary)" }}
              >
                Q{i + 1}:{" "}
                {q.question.length > 80
                  ? q.question.slice(0, 80) + "…"
                  : q.question}
              </p>
              <div className="flex items-center gap-3 flex-wrap">
                <span
                  className="text-xs"
                  style={{ color: "var(--text-muted)" }}
                >
                  {ans.timeTaken}s
                </span>
                <span
                  className="text-xs font-semibold"
                  style={{
                    color: ans.isCorrect ? "#10b981" : "var(--text-muted)",
                  }}
                >
                  +{ans.pointsEarned} pts
                </span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function Results({ result, onRestart }: ResultsProps) {
  const percentage = (result.earnedPoints / result.totalPoints) * 100;
  const accuracy = (result.correctAnswers / result.totalQuestions) * 100;
  const avgTime = Math.round(result.timeSpentSeconds / result.totalQuestions);

  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col gap-6 pb-16">
      {/* Score card */}
      <div className="glass-card p-8 flex flex-col items-center gap-6 opacity-0-init animate-pop">
        <div>
          <p
            className="text-center text-sm font-semibold uppercase tracking-widest mb-1"
            style={{ color: "var(--accent-purple)" }}
          >
            Quiz Complete
          </p>
          <h1
            className="text-3xl font-black text-center"
            style={{ fontFamily: "'Space Grotesk', sans-serif", color: "var(--text-primary)" }}
          >
            Your Results
          </h1>
        </div>

        <ScoreRing percentage={percentage} />

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-4 w-full">
          {[
            { label: "Correct", value: `${result.correctAnswers}/${result.totalQuestions}`, color: "var(--accent-emerald)" },
            { label: "Accuracy", value: `${Math.round(accuracy)}%`, color: "var(--accent-purple)" },
            { label: "Avg Time", value: `${avgTime}s`, color: "var(--accent-cyan)" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl p-4 flex flex-col items-center gap-1"
              style={{ background: "rgba(255,255,255,0.04)", border: "1px solid var(--border)" }}
            >
              <span
                className="text-xl font-black"
                style={{ color: stat.color, fontFamily: "'Space Grotesk', sans-serif" }}
              >
                {stat.value}
              </span>
              <span
                className="text-xs font-medium"
                style={{ color: "var(--text-muted)" }}
              >
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        {/* Points */}
        <div
          className="w-full rounded-2xl px-6 py-4 text-center"
          style={{ background: "rgba(139,92,246,0.1)", border: "1px solid rgba(139,92,246,0.3)" }}
        >
          <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
            Total Points Earned
          </p>
          <p
            className="text-3xl font-black"
            style={{ color: "var(--accent-purple)", fontFamily: "'Space Grotesk', sans-serif" }}
          >
            {result.earnedPoints}{" "}
            <span className="text-lg font-normal" style={{ color: "var(--text-muted)" }}>
              / {result.totalPoints}
            </span>
          </p>
        </div>

        <button
          className="btn-primary w-full text-base"
          onClick={onRestart}
          id="restart-quiz-btn"
        >
          🔄 Play Again
        </button>
      </div>

      {/* Review */}
      <div className="glass-card p-6">
        <AnswerReview answers={result.answers} />
      </div>
    </div>
  );
}
