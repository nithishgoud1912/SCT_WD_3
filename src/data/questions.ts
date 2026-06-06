import { Question } from "@/types/quiz";

export const QUIZ_QUESTIONS: Question[] = [
  // ─── Single Select ─────────────────────────────────────────────────
  {
    id: 1,
    type: "single",
    points: 10,
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "Home Tool Markup Language",
      "Hyperlinks and Text Markup Language",
      "High Transfer Markup Language",
    ],
    correctIndex: 0,
    explanation:
      "HTML stands for Hyper Text Markup Language — the standard language for creating web pages.",
  },
  {
    id: 2,
    type: "single",
    points: 10,
    question: "Which JavaScript keyword is used to declare a block-scoped variable?",
    options: ["var", "let", "def", "dim"],
    correctIndex: 1,
    explanation:
      "`let` (and `const`) are block-scoped variable declarations introduced in ES6. `var` is function-scoped.",
  },
  {
    id: 3,
    type: "single",
    points: 10,
    question: "Which HTTP status code indicates 'Not Found'?",
    options: ["200", "301", "404", "500"],
    correctIndex: 2,
    explanation:
      "404 is the HTTP status code for 'Not Found'. 200 = OK, 301 = Moved Permanently, 500 = Server Error.",
  },
  {
    id: 4,
    type: "single",
    points: 15,
    question: "In React, what hook is used to manage side effects?",
    options: ["useState", "useEffect", "useContext", "useReducer"],
    correctIndex: 1,
    explanation:
      "`useEffect` runs after render and is used for side effects like data fetching, subscriptions, or DOM mutations.",
  },
  {
    id: 5,
    type: "single",
    points: 15,
    question: "Which CSS property creates a stacking context and controls element depth?",
    options: ["position", "z-index", "opacity", "transform"],
    correctIndex: 1,
    explanation:
      "`z-index` controls the stack order of elements along the Z-axis, but only works on positioned elements.",
  },

  // ─── Multi Select ──────────────────────────────────────────────────
  {
    id: 6,
    type: "multi",
    points: 20,
    question: "Which of the following are valid JavaScript data types? (Select all that apply)",
    options: ["string", "boolean", "integer", "undefined", "symbol"],
    correctIndices: [0, 1, 3, 4],
    explanation:
      "JavaScript has 7 primitive types: string, number, bigint, boolean, undefined, symbol, and null. `integer` is NOT a JS type.",
  },
  {
    id: 7,
    type: "multi",
    points: 20,
    question: "Which of the following are React Hooks? (Select all that apply)",
    options: ["useState", "componentDidMount", "useCallback", "useRef", "render"],
    correctIndices: [0, 2, 3],
    explanation:
      "`useState`, `useCallback`, and `useRef` are built-in React Hooks. `componentDidMount` and `render` are class component lifecycle methods.",
  },
  {
    id: 8,
    type: "multi",
    points: 20,
    question: "Which HTTP methods are considered 'safe' (do not modify resources)?",
    options: ["GET", "POST", "HEAD", "PUT", "OPTIONS"],
    correctIndices: [0, 2, 4],
    explanation:
      "GET, HEAD, and OPTIONS are safe methods — they only retrieve data. POST and PUT can create or modify resources.",
  },
  {
    id: 9,
    type: "multi",
    points: 25,
    question: "Which of the following are CSS layout models? (Select all that apply)",
    options: ["Flexbox", "GridBox", "Grid", "Float", "Absolute Flow"],
    correctIndices: [0, 2, 3],
    explanation:
      "Flexbox, Grid, and Float are real CSS layout mechanisms. 'GridBox' and 'Absolute Flow' are not CSS layout models.",
  },

  // ─── Fill in the Blank ─────────────────────────────────────────────
  {
    id: 10,
    type: "fill",
    points: 15,
    question: "Complete the sentence: In Git, the command used to create a new branch and switch to it immediately is `git _____ -b <branch-name>`.",
    acceptedAnswers: ["checkout", "git checkout"],
    hint: "It's the same command used to switch between existing branches.",
    explanation:
      "`git checkout -b <name>` creates a new branch and switches to it. Newer Git versions also support `git switch -c`.",
  },
  {
    id: 11,
    type: "fill",
    points: 15,
    question: "JavaScript's `typeof null` returns ______ (a well-known language quirk).",
    acceptedAnswers: ["object", '"object"', "'object'"],
    hint: "It's one of the oldest bugs in JavaScript, preserved for backward compatibility.",
    explanation:
      "`typeof null === 'object'` is a historic JavaScript bug from its initial implementation and was kept for backward compatibility.",
  },
  {
    id: 12,
    type: "fill",
    points: 20,
    question:
      "In CSS, the `box-sizing: ______` property makes padding and border included in the element's total width and height.",
    acceptedAnswers: ["border-box", "border box"],
    hint: "This is the value used by most CSS resets today.",
    explanation:
      "`box-sizing: border-box` includes padding and borders in the element's declared width/height, making layouts more predictable.",
  },
];

export const QUIZ_CONFIG = {
  timePerQuestion: 30, // seconds
  passingScore: 70,    // percentage
};
