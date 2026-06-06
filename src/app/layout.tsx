import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "QuizMaster Pro — Interactive Quiz Game",
  description:
    "An interactive multiple-choice quiz game featuring single-select, multi-select, and fill-in-the-blank questions with real-time scoring.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
