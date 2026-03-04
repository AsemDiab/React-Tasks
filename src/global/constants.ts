import type { Question } from "./types";

export const easyQuestions: Question[] = [
  {
    question: "What is TypeScript?",
    answers: [
      "A CSS framework",
      "A superset of JavaScript",
      "A database",
      "A browser",
    ],
    correctAnswer: 1,
  },
  {
    question: "Which type represents text?",
    answers: ["number", "boolean", "string", "void"],
    correctAnswer: 2,
  },
  {
    question: "Which keyword prevents reassignment?",
    answers: ["let", "var", "const", "static"],
    correctAnswer: 2,
  },
  {
    question: "Which type represents true or false?",
    answers: ["string", "boolean", "number", "any"],
    correctAnswer: 1,
  },
  {
    question: "How do you define an array of numbers?",
    answers: ["number[]", "numbers()", "array<number>", "Number[]()"],
    correctAnswer: 0,
  },
];

export const mediumQuestions: Question[] = [
  {
    question: "What does 'any' type do?",
    answers: [
      "Restricts type strictly",
      "Disables type checking",
      "Makes variable readonly",
      "Creates a union type",
    ],
    correctAnswer: 1,
  },
  {
    question: "What is a union type?",
    answers: [
      "A type that can be multiple possible types",
      "A merged class",
      "A readonly object",
      "An interface extension",
    ],
    correctAnswer: 0,
  },
  {
    question: "What does 'readonly' do?",
    answers: [
      "Makes property optional",
      "Prevents modification",
      "Makes it global",
      "Deletes the property",
    ],
    correctAnswer: 1,
  },
  {
    question: "Which keyword is used for inheritance?",
    answers: ["implements", "extends", "super", "override"],
    correctAnswer: 1,
  },
  {
    question: "What is a tuple?",
    answers: [
      "An object",
      "A function",
      "An array with fixed types and length",
      "A loop",
    ],
    correctAnswer: 2,
  },
];

export const hardQuestions: Question[] = [
  {
    question: "What does the 'never' type represent?",
    answers: [
      "A nullable value",
      "A function that never returns",
      "An optional type",
      "A deprecated feature",
    ],
    correctAnswer: 1,
  },
  {
    question: "What is a generic?",
    answers: [
      "A reusable type parameter",
      "A built-in function",
      "A global variable",
      "A decorator",
    ],
    correctAnswer: 0,
  },
  {
    question: "What does 'keyof' return?",
    answers: [
      "Object values",
      "Object keys as a type",
      "Array indexes",
      "Boolean result",
    ],
    correctAnswer: 1,
  },
  {
    question: "What does 'Partial<T>' do?",
    answers: [
      "Makes all properties optional",
      "Deletes properties",
      "Makes properties readonly",
      "Freezes object",
    ],
    correctAnswer: 0,
  },
  {
    question: "What does 'infer' do in conditional types?",
    answers: [
      "Imports a type",
      "Automatically extracts a type inside conditional types",
      "Extends an interface",
      "Declares a variable",
    ],
    correctAnswer: 1,
  },
];

export const QUESTIONS = {
  easy: easyQuestions,
  medium: mediumQuestions,
  hard: hardQuestions,
};

export const EASY = "easy";
export const MEDIUM = "medium";
export const HARD = "hard";

export const PRESTART = "preStart";
export const STARTED = "started";
export const FINISHED = "finished";

export const LEADERBOARD_NAME = {
  medium: "mediumLeaderboard",
  hard: "hardLeaderboard",
  easy: "easyLeaderboard",
};
