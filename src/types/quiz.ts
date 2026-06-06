// ─── Question Types ─────────────────────────────────────────────────────────

export type QuestionType = "single" | "multi" | "fill";

export interface BaseQuestion {
  id: number;
  type: QuestionType;
  question: string;
  explanation: string;
  points: number;
}

export interface SingleQuestion extends BaseQuestion {
  type: "single";
  options: string[];
  correctIndex: number;
}

export interface MultiQuestion extends BaseQuestion {
  type: "multi";
  options: string[];
  correctIndices: number[];
}

export interface FillQuestion extends BaseQuestion {
  type: "fill";
  acceptedAnswers: string[]; // case-insensitive comparison
  hint?: string;
}

export type Question = SingleQuestion | MultiQuestion | FillQuestion;

// ─── Quiz State ──────────────────────────────────────────────────────────────

export interface UserAnswer {
  questionId: number;
  selectedIndices?: number[];   // for single / multi
  textAnswer?: string;          // for fill
  isCorrect: boolean;
  timeTaken: number;            // seconds
  pointsEarned: number;
}

export interface QuizResult {
  totalQuestions: number;
  correctAnswers: number;
  totalPoints: number;
  earnedPoints: number;
  answers: UserAnswer[];
  timeSpentSeconds: number;
}
