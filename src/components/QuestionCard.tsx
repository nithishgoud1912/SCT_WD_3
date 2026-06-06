"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  Question,
  SingleQuestion,
  MultiQuestion,
  FillQuestion,
  UserAnswer,
} from "@/types/quiz";

interface QuestionCardProps {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  timeLeft: number;
  totalTime: number;
  onAnswer: (answer: Omit<UserAnswer, "timeTaken" | "pointsEarned">) => void;
  onNext: () => void;
  isLastQuestion: boolean;
}

const LETTERS = ["A", "B", "C", "D", "E", "F"];

/* ─── Single-select ───────────────────────────────────────────────────────── */
function SingleSelect({
  q,
  answered,
  onSelect,
}: {
  q: SingleQuestion;
  answered: { selectedIndex: number; isCorrect: boolean } | null;
  onSelect: (idx: number) => void;
}) {
  return (
    <div className="flex flex-col gap-3">
      {q.options.map((opt, idx) => {
        let cls = "option-btn opacity-0-init animate-fadeInUp";
        if (idx === 0) cls += " stagger-1";
        else if (idx === 1) cls += " stagger-2";
        else if (idx === 2) cls += " stagger-3";
        else cls += " stagger-4";

        if (answered) {
          cls += " disabled";
          if (idx === q.correctIndex) cls += " correct";
          else if (idx === answered.selectedIndex && !answered.isCorrect)
            cls += " incorrect";
        } else if (!answered) {
          // default
        }

        return (
          <button
            key={idx}
            className={cls}
            onClick={() => !answered && onSelect(idx)}
          >
            <span className="option-letter">{LETTERS[idx]}</span>
            <span>{opt}</span>
            {answered && idx === q.correctIndex && (
              <span className="ml-auto text-emerald-400 text-lg">✓</span>
            )}
            {answered &&
              idx === answered.selectedIndex &&
              !answered.isCorrect &&
              idx !== q.correctIndex && (
                <span className="ml-auto text-red-400 text-lg">✗</span>
              )}
          </button>
        );
      })}
    </div>
  );
}

/* ─── Multi-select ────────────────────────────────────────────────────────── */
function MultiSelect({
  q,
  answered,
  pendingIndices,
  onToggle,
}: {
  q: MultiQuestion;
  answered: { selectedIndices: number[]; isCorrect: boolean } | null;
  pendingIndices: number[];
  onToggle: (idx: number) => void;
}) {
  return (
    <div className="flex flex-col gap-3">
      <p className="text-xs text-purple-400 font-medium mb-1 opacity-80">
        Select all that apply
      </p>
      {q.options.map((opt, idx) => {
        const isSelected = answered
          ? answered.selectedIndices.includes(idx)
          : pendingIndices.includes(idx);
        const isCorrectOpt = q.correctIndices.includes(idx);

        let cls = "option-btn opacity-0-init animate-fadeInUp";
        if (idx < LETTERS.length) cls += ` stagger-${idx + 1}`;

        if (answered) {
          cls += " disabled";
          if (isCorrectOpt) cls += " correct";
          else if (isSelected && !isCorrectOpt) cls += " incorrect";
        } else if (isSelected) {
          cls += " selected";
        }

        return (
          <button
            key={idx}
            className={cls}
            onClick={() => !answered && onToggle(idx)}
          >
            <span className="multi-checkbox">
              {(isSelected || isCorrectOpt) && answered && (
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path
                    d="M2 6l3 3 5-5"
                    stroke="white"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
              {isSelected && !answered && (
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path
                    d="M2 6l3 3 5-5"
                    stroke="white"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </span>
            <span>{opt}</span>
            {answered && isCorrectOpt && (
              <span className="ml-auto text-emerald-400 text-sm">✓</span>
            )}
          </button>
        );
      })}
    </div>
  );
}

/* ─── Fill in the blank ───────────────────────────────────────────────────── */
function FillBlank({
  q,
  answered,
  textValue,
  onTextChange,
}: {
  q: FillQuestion;
  answered: { textAnswer: string; isCorrect: boolean } | null;
  textValue: string;
  onTextChange: (v: string) => void;
}) {
  return (
    <div className="flex flex-col gap-4">
      {q.hint && !answered && (
        <p className="text-xs text-amber-400/80 flex items-center gap-2">
          <span>💡</span>
          <span>Hint: {q.hint}</span>
        </p>
      )}
      <input
        id={`fill-input-${q.id}`}
        type="text"
        className={`fill-input ${
          answered
            ? answered.isCorrect
              ? "correct"
              : "incorrect"
            : ""
        }`}
        placeholder="Type your answer here…"
        value={answered ? answered.textAnswer : textValue}
        onChange={(e) => onTextChange(e.target.value)}
        disabled={!!answered}
        autoComplete="off"
        spellCheck={false}
      />
      {answered && (
        <div
          className={`rounded-xl px-4 py-3 text-sm ${
            answered.isCorrect
              ? "bg-emerald-500/10 border border-emerald-500/30 text-emerald-400"
              : "bg-red-500/10 border border-red-500/30 text-red-400"
          }`}
        >
          {answered.isCorrect ? (
            <span>✓ Correct! &quot;{answered.textAnswer}&quot; is right.</span>
          ) : (
            <span>
              ✗ &quot;{answered.textAnswer}&quot; is incorrect. The accepted
              answer is:{" "}
              <strong className="text-emerald-400">
                {q.acceptedAnswers[0]}
              </strong>
            </span>
          )}
        </div>
      )}
    </div>
  );
}

/* ─── Main Question Card ──────────────────────────────────────────────────── */
export default function QuestionCard({
  question,
  questionNumber,
  totalQuestions,
  timeLeft,
  totalTime,
  onAnswer,
  onNext,
  isLastQuestion,
}: QuestionCardProps) {
  // Single select state
  const [singleAnswered, setSingleAnswered] = useState<{
    selectedIndex: number;
    isCorrect: boolean;
  } | null>(null);

  // Multi select state
  const [multiPending, setMultiPending] = useState<number[]>([]);
  const [multiAnswered, setMultiAnswered] = useState<{
    selectedIndices: number[];
    isCorrect: boolean;
  } | null>(null);

  // Fill state
  const [fillText, setFillText] = useState("");
  const [fillAnswered, setFillAnswered] = useState<{
    textAnswer: string;
    isCorrect: boolean;
  } | null>(null);

  const [showExplanation, setShowExplanation] = useState(false);

  const isAnswered =
    singleAnswered !== null || multiAnswered !== null || fillAnswered !== null;

  // reset when question changes
  useEffect(() => {
    setSingleAnswered(null);
    setMultiPending([]);
    setMultiAnswered(null);
    setFillText("");
    setFillAnswered(null);
    setShowExplanation(false);
  }, [question.id]);

  /* ── handlers ── */
  const handleSingle = useCallback(
    (idx: number) => {
      if (singleAnswered) return;
      const q = question as SingleQuestion;
      const isCorrect = idx === q.correctIndex;
      setSingleAnswered({ selectedIndex: idx, isCorrect });
      onAnswer({
        questionId: question.id,
        selectedIndices: [idx],
        isCorrect,
      });
    },
    [question, singleAnswered, onAnswer]
  );

  const handleMultiToggle = useCallback(
    (idx: number) => {
      setMultiPending((prev) =>
        prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
      );
    },
    []
  );

  const handleMultiSubmit = useCallback(() => {
    const q = question as MultiQuestion;
    const sorted = [...multiPending].sort();
    const correctSorted = [...q.correctIndices].sort();
    const isCorrect =
      sorted.length === correctSorted.length &&
      sorted.every((v, i) => v === correctSorted[i]);
    setMultiAnswered({ selectedIndices: multiPending, isCorrect });
    onAnswer({
      questionId: question.id,
      selectedIndices: multiPending,
      isCorrect,
    });
  }, [question, multiPending, onAnswer]);

  const handleFillSubmit = useCallback(() => {
    const q = question as FillQuestion;
    const normalised = fillText.trim().toLowerCase();
    const isCorrect = q.acceptedAnswers.some(
      (a) => a.toLowerCase() === normalised
    );
    setFillAnswered({ textAnswer: fillText.trim(), isCorrect });
    onAnswer({
      questionId: question.id,
      textAnswer: fillText.trim(),
      isCorrect,
    });
  }, [question, fillText, onAnswer]);

  /* ── Type badge ── */
  const typeBadge = {
    single: { label: "Single Select", cls: "type-single" },
    multi: { label: "Multi Select", cls: "type-multi" },
    fill: { label: "Fill in Blank", cls: "type-fill" },
  }[question.type];

  return (
    <div
      className="glass-card p-7 w-full max-w-2xl mx-auto opacity-0-init animate-fadeInUp"
      key={question.id}
    >
      {/* Header row */}
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div className="flex items-center gap-3">
          <span
            className="text-xs font-semibold px-3 py-1 rounded-full"
            style={{
              background: "rgba(255,255,255,0.06)",
              color: "var(--text-secondary)",
              border: "1px solid var(--border)",
            }}
          >
            Q{questionNumber} / {totalQuestions}
          </span>
          <span className={`type-badge ${typeBadge.cls}`}>
            {typeBadge.label}
          </span>
        </div>
        <span className="text-xs font-semibold" style={{ color: "var(--accent-amber)" }}>
          +{question.points} pts
        </span>
      </div>

      {/* Question text */}
      <h2
        className="text-lg font-semibold leading-relaxed mb-7"
        style={{ color: "var(--text-primary)", fontFamily: "'Space Grotesk', sans-serif" }}
      >
        {question.question}
      </h2>

      {/* Options */}
      {question.type === "single" && (
        <SingleSelect
          q={question as SingleQuestion}
          answered={singleAnswered}
          onSelect={handleSingle}
        />
      )}

      {question.type === "multi" && (
        <MultiSelect
          q={question as MultiQuestion}
          answered={multiAnswered}
          pendingIndices={multiPending}
          onToggle={handleMultiToggle}
        />
      )}

      {question.type === "fill" && (
        <FillBlank
          q={question as FillQuestion}
          answered={fillAnswered}
          textValue={fillText}
          onTextChange={setFillText}
        />
      )}

      {/* Submit / Explanation / Next */}
      <div className="mt-7 flex flex-col gap-4">
        {/* Submit buttons (before answer) */}
        {!isAnswered && (
          <>
            {question.type === "multi" && (
              <button
                className="btn-primary w-full"
                onClick={handleMultiSubmit}
                disabled={multiPending.length === 0}
                style={{ opacity: multiPending.length === 0 ? 0.45 : 1 }}
              >
                Confirm Selection ({multiPending.length} selected)
              </button>
            )}
            {question.type === "fill" && (
              <button
                className="btn-primary w-full"
                onClick={handleFillSubmit}
                disabled={fillText.trim().length === 0}
                style={{ opacity: fillText.trim().length === 0 ? 0.45 : 1 }}
              >
                Submit Answer
              </button>
            )}
          </>
        )}

        {/* After answer */}
        {isAnswered && (
          <>
            {/* Toggle explanation */}
            <button
              className="btn-ghost w-full"
              onClick={() => setShowExplanation((v) => !v)}
            >
              {showExplanation ? "Hide" : "Show"} Explanation
            </button>

            {showExplanation && (
              <div
                className="rounded-xl p-4 text-sm leading-relaxed animate-fadeIn"
                style={{
                  background: "rgba(139,92,246,0.08)",
                  border: "1px solid rgba(139,92,246,0.25)",
                  color: "var(--text-secondary)",
                }}
              >
                <strong style={{ color: "var(--accent-purple)" }}>
                  Explanation:{" "}
                </strong>
                {question.explanation}
              </div>
            )}

            <button className="btn-primary w-full" onClick={onNext}>
              {isLastQuestion ? "View Results →" : "Next Question →"}
            </button>
          </>
        )}
      </div>
    </div>
  );
}
