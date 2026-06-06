"use client";

import React from "react";

interface WelcomeProps {
  onStart: () => void;
  totalQuestions: number;
  totalPoints: number;
}

const features = [
  { icon: "🎯", label: "Single Select", desc: "Pick the one right answer" },
  { icon: "☑️", label: "Multi Select", desc: "Choose all that apply" },
  { icon: "✏️", label: "Fill in Blank", desc: "Type the correct answer" },
];

const rules = [
  "30 seconds per question",
  "Unanswered questions auto-skip when time runs out",
  "Explanations available after every answer",
  "Score tracked with bonus points per question",
];

export default function Welcome({
  onStart,
  totalQuestions,
  totalPoints,
}: WelcomeProps) {
  return (
    <div className="w-full max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 pb-16 items-start">
      {/* Left Column - Hero Card */}
      <div className="lg:col-span-7 flex flex-col w-full">
        <div
          className="glass-card p-8 lg:p-10 flex flex-col items-center text-center gap-6 lg:gap-8 opacity-0-init animate-pop"
          style={{ border: "1px solid rgba(139,92,246,0.3)" }}
        >
          {/* Logo / Icon */}
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl"
            style={{
              background: "linear-gradient(135deg, rgba(139,92,246,0.3), rgba(6,182,212,0.2))",
              border: "1.5px solid rgba(139,92,246,0.4)",
              boxShadow: "0 8px 32px rgba(139,92,246,0.2)",
            }}
          >
            🧠
          </div>

          <div>
            <h1
              className="text-4xl lg:text-5xl font-black mb-3"
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                background: "linear-gradient(135deg, #f0f0ff 0%, #a78bfa 60%, #06b6d4 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              QuizMaster Pro
            </h1>
            <p
              className="text-sm lg:text-base leading-relaxed"
              style={{ color: "var(--text-secondary)", maxWidth: 420, margin: "0 auto" }}
            >
              An interactive quiz with multiple question types, live timers, and
              detailed answer explanations.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4 w-full">
            {[
              { label: "Questions", value: totalQuestions, icon: "📝" },
              { label: "Total Points", value: totalPoints, icon: "⭐" },
            ].map((s) => (
              <div
                key={s.label}
                className="rounded-2xl p-4 flex flex-col items-center gap-1"
                style={{ background: "rgba(255,255,255,0.03)", border: "1px solid var(--border)" }}
              >
                <span className="text-xl">{s.icon}</span>
                <span
                  className="text-xl lg:text-2xl font-black"
                  style={{ color: "var(--text-primary)", fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {s.value}
                </span>
                <span className="text-[11px] font-medium" style={{ color: "var(--text-muted)" }}>
                  {s.label}
                </span>
              </div>
            ))}
          </div>

          <button
            id="start-quiz-btn"
            className="btn-primary w-full text-base py-3.5 animate-pulse-glow"
            onClick={onStart}
          >
            Start Quiz →
          </button>
        </div>
      </div>

      {/* Right Column - Rules & Features */}
      <div className="lg:col-span-5 flex flex-col gap-6 w-full">
        {/* Question types */}
        <div className="glass-card p-6 lg:p-8 opacity-0-init animate-fadeInUp stagger-2">
          <h2
            className="text-[11px] font-bold uppercase tracking-widest mb-4"
            style={{ color: "var(--text-muted)" }}
          >
            Question Types
          </h2>
          <div className="grid grid-cols-3 gap-3">
            {features.map((f) => (
              <div
                key={f.label}
                className="rounded-2xl p-3 lg:p-4 flex flex-col gap-1.5 text-center"
                style={{ background: "rgba(255,255,255,0.02)", border: "1px solid var(--border)" }}
              >
                <span className="text-xl">{f.icon}</span>
                <span
                  className="text-xs font-semibold"
                  style={{ color: "var(--text-primary)" }}
                >
                  {f.label}
                </span>
                <span className="text-[10px]" style={{ color: "var(--text-muted)" }}>
                  {f.desc}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Rules */}
        <div className="glass-card p-6 lg:p-8 opacity-0-init animate-fadeInUp stagger-3">
          <h2
            className="text-[11px] font-bold uppercase tracking-widest mb-4"
            style={{ color: "var(--text-muted)" }}
          >
            How it works
          </h2>
          <ul className="flex flex-col gap-3.5">
            {rules.map((r, i) => (
              <li key={i} className="flex items-center gap-3">
                <span
                  className="w-5 h-5 rounded-lg flex items-center justify-center text-[10px] font-bold flex-shrink-0"
                  style={{ background: "rgba(139,92,246,0.15)", color: "var(--accent-purple)" }}
                >
                  {i + 1}
                </span>
                <span className="text-xs lg:text-sm" style={{ color: "var(--text-secondary)" }}>
                  {r}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
