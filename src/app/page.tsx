"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import { QUIZ_QUESTIONS, QUIZ_CONFIG } from "@/data/questions";
import { UserAnswer, QuizResult } from "@/types/quiz";
import Welcome from "@/components/Welcome";
import QuestionCard from "@/components/QuestionCard";
import Timer from "@/components/Timer";
import Results from "@/components/Results";

type Phase = "welcome" | "quiz" | "results";

const TOTAL_POINTS = QUIZ_QUESTIONS.reduce((s, q) => s + q.points, 0);

export default function QuizPage() {
  const [phase, setPhase] = useState<Phase>("welcome");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<UserAnswer[]>([]);
  const [timeLeft, setTimeLeft] = useState(QUIZ_CONFIG.timePerQuestion);
  const [quizStartTime, setQuizStartTime] = useState(0);
  const [questionStartTime, setQuestionStartTime] = useState(0);

  // Pending answer buffer — filled by QuestionCard before user clicks Next
  const pendingAnswer = useRef<Omit<UserAnswer, "timeTaken" | "pointsEarned"> | null>(null);

  const currentQuestion = QUIZ_QUESTIONS[currentIndex];
  const isLastQuestion = currentIndex === QUIZ_QUESTIONS.length - 1;

  /* ─── Timer tick ─────────────────────────────────────────────────────── */
  useEffect(() => {
    if (phase !== "quiz") return;

    setTimeLeft(QUIZ_CONFIG.timePerQuestion);
    setQuestionStartTime(Date.now());

    const interval = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(interval);
          // Auto-skip: record as incorrect if no pending answer
          handleAutoSkip();
          return 0;
        }
        return t - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, currentIndex]);

  /* ─── Handlers ───────────────────────────────────────────────────────── */
  const handleStart = () => {
    setCurrentIndex(0);
    setAnswers([]);
    pendingAnswer.current = null;
    setQuizStartTime(Date.now());
    setPhase("quiz");
  };

  const handleAnswer = useCallback(
    (ans: Omit<UserAnswer, "timeTaken" | "pointsEarned">) => {
      pendingAnswer.current = ans;
    },
    []
  );

  const commitAnswer = useCallback(
    (auto = false) => {
      const timeTaken = Math.round((Date.now() - questionStartTime) / 1000);

      const raw = pendingAnswer.current ?? {
        questionId: currentQuestion.id,
        isCorrect: false,
      };

      const pointsEarned = raw.isCorrect ? currentQuestion.points : 0;

      const fullAnswer: UserAnswer = {
        ...raw,
        timeTaken,
        pointsEarned,
      };

      setAnswers((prev) => [...prev, fullAnswer]);
      pendingAnswer.current = null;
      return fullAnswer;
    },
    [currentQuestion, questionStartTime]
  );

  const handleNext = useCallback(() => {
    commitAnswer();

    if (isLastQuestion) {
      setPhase("results");
    } else {
      setCurrentIndex((i) => i + 1);
    }
  }, [commitAnswer, isLastQuestion]);

  const handleAutoSkip = useCallback(() => {
    // Only auto-skip if no answer was committed yet for this question
    if (pendingAnswer.current === null) {
      pendingAnswer.current = {
        questionId: currentQuestion.id,
        isCorrect: false,
      };
    }
    commitAnswer(true);

    if (isLastQuestion) {
      setPhase("results");
    } else {
      setCurrentIndex((i) => i + 1);
    }
  }, [commitAnswer, currentQuestion, isLastQuestion]);

  /* ─── Build Result ───────────────────────────────────────────────────── */
  const buildResult = (): QuizResult => {
    const correctAnswers = answers.filter((a) => a.isCorrect).length;
    const earnedPoints = answers.reduce((s, a) => s + a.pointsEarned, 0);
    const timeSpentSeconds = Math.round((Date.now() - quizStartTime) / 1000);

    return {
      totalQuestions: QUIZ_QUESTIONS.length,
      correctAnswers,
      totalPoints: TOTAL_POINTS,
      earnedPoints,
      answers,
      timeSpentSeconds,
    };
  };

  /* ─── Progress ───────────────────────────────────────────────────────── */
  const progressPct =
    phase === "quiz"
      ? ((currentIndex) / QUIZ_QUESTIONS.length) * 100
      : phase === "results"
      ? 100
      : 0;

  /* ─── Render ──────────────────────────────────────────────────────────── */
  return (
    <>
      {/* Animated background */}
      <div className="bg-animated" />
      <div className="bg-glow-pink" />
      <div className="bg-grid" />

      {/* Main layout */}
      <div
        className="relative z-10 min-h-screen flex flex-col"
        style={{ fontFamily: "'Inter', sans-serif" }}
      >
        {/* ── Fixed Header Wrapper ── */}
        <div 
          className="fixed top-0 left-0 right-0 z-20 flex flex-col"
          style={{
            background: "rgba(8, 8, 12, 0.8)",
            backdropFilter: "blur(20px)",
            borderBottom: "1px solid rgba(255, 255, 255, 0.05)",
          }}
        >
          {/* Top Nav */}
          <header className="h-16 flex items-center px-6">
            <div className="max-w-5xl mx-auto flex items-center justify-between w-full">
              {/* Brand */}
              <button
                onClick={() => {
                  if (phase === "quiz") {
                    if (confirm("Are you sure you want to leave the quiz? Your current progress will be lost.")) {
                      setPhase("welcome");
                    }
                  } else {
                    setPhase("welcome");
                  }
                }}
                className="flex items-center gap-3 group cursor-pointer text-left focus:outline-none"
                title="Go to Welcome Page"
              >
                <span className="text-2xl transition-transform duration-300 group-hover:scale-110">🧠</span>
                <div className="flex flex-col">
                  <span
                    className="font-bold text-lg leading-none"
                    style={{
                      fontFamily: "'Space Grotesk', sans-serif",
                      background: "linear-gradient(135deg, #f0f0ff, #a78bfa)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                    }}
                  >
                    QuizMaster Pro
                  </span>
                  {phase !== "welcome" && (
                    <span className="text-[10px] text-violet-400/80 group-hover:text-violet-300 transition-colors mt-1 font-medium">
                      ← Back to Home
                    </span>
                  )}
                </div>
              </button>

              {/* Right side */}
              {phase === "quiz" && (
                <div className="flex items-center gap-4">
                  <Timer
                    secondsLeft={timeLeft}
                    totalSeconds={QUIZ_CONFIG.timePerQuestion}
                  />
                </div>
              )}

              {phase === "results" && (
                <button
                  className="btn-ghost text-sm py-2 px-4"
                  onClick={handleStart}
                >
                  🔄 Restart
                </button>
              )}
            </div>
          </header>

          {/* Progress bar */}
          {phase !== "welcome" && (
            <div className="px-6 pb-3 pt-1 border-t border-white/5 bg-black/10">
              <div className="max-w-5xl mx-auto">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px]" style={{ color: "var(--text-muted)" }}>
                    {phase === "quiz"
                      ? `Question ${currentIndex + 1} of ${QUIZ_QUESTIONS.length}`
                      : "Completed!"}
                  </span>
                  <span className="text-[10px]" style={{ color: "var(--text-muted)" }}>
                    {Math.round(progressPct)}%
                  </span>
                </div>
                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* ── Content ── */}
        <main 
          className="flex-grow flex items-start justify-center px-4 overflow-y-auto"
          style={{
            paddingTop: phase === "welcome" ? "6.5rem" : "8.5rem",
            paddingBottom: "1rem",
          }}
        >
          <div className="w-full max-w-5xl mx-auto flex flex-col items-center">
            {phase === "welcome" && (
              <Welcome
                onStart={handleStart}
                totalQuestions={QUIZ_QUESTIONS.length}
                totalPoints={TOTAL_POINTS}
              />
            )}

            {phase === "quiz" && (
              <div className="w-full max-w-2xl">
                <QuestionCard
                  key={currentQuestion.id}
                  question={currentQuestion}
                  questionNumber={currentIndex + 1}
                  totalQuestions={QUIZ_QUESTIONS.length}
                  timeLeft={timeLeft}
                  totalTime={QUIZ_CONFIG.timePerQuestion}
                  onAnswer={handleAnswer}
                  onNext={handleNext}
                  isLastQuestion={isLastQuestion}
                />
              </div>
            )}

            {phase === "results" && (
              <div className="w-full max-w-2xl">
                <Results result={buildResult()} onRestart={handleStart} />
              </div>
            )}
          </div>
        </main>

        {/* Footer */}
        <footer
          className="text-center py-4 text-xs"
          style={{ color: "var(--text-muted)", borderTop: "1px solid var(--border)" }}
        >
          Built with Next.js · QuizMaster Pro 2026
        </footer>
      </div>
    </>
  );
}
