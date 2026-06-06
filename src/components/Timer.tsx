"use client";

import React from "react";

interface TimerProps {
  secondsLeft: number;
  totalSeconds: number;
}

export default function Timer({ secondsLeft, totalSeconds }: TimerProps) {
  const radius = 24;
  const circumference = 2 * Math.PI * radius;
  const progress = secondsLeft / totalSeconds;
  const offset = circumference * (1 - progress);

  const color =
    secondsLeft > totalSeconds * 0.5
      ? "#8b5cf6"
      : secondsLeft > totalSeconds * 0.25
      ? "#f59e0b"
      : "#ef4444";

  const isUrgent = secondsLeft <= 10;

  return (
    <div
      className="flex items-center gap-3"
      title={`${secondsLeft}s remaining`}
    >
      <div className="relative flex items-center justify-center" style={{ width: 64, height: 64 }}>
        <svg width="64" height="64" viewBox="0 0 64 64">
          {/* Track */}
          <circle
            cx="32"
            cy="32"
            r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.07)"
            strokeWidth="4"
          />
          {/* Fill */}
          <circle
            cx="32"
            cy="32"
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className="timer-ring"
            style={{
              transform: "rotate(-90deg)",
              transformOrigin: "center",
              transition: "stroke-dashoffset 1s linear, stroke 0.4s ease",
            }}
          />
        </svg>
        <span
          className="absolute font-bold text-sm"
          style={{
            color,
            fontVariantNumeric: "tabular-nums",
            animation: isUrgent ? "pulse-glow 1s ease-in-out infinite" : "none",
          }}
        >
          {secondsLeft}
        </span>
      </div>
    </div>
  );
}
