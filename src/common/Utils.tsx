import type { Question } from "../global/types";

export function shuffleQuestions(questions: Question[]): Question[] {
  // Deep copy to avoid mutating original
  const cloned = questions.map((q) => ({
    question: q.question,
    answers: [...q.answers],
    correctAnswer: q.correctAnswer,
  }));

  // Shuffle questions
  for (let i = cloned.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cloned[i], cloned[j]] = [cloned[j], cloned[i]];
  }

  // Shuffle answers inside each question
  cloned.forEach((q) => {
    const correctValue = q.answers[q.correctAnswer];

    // Shuffle answers
    for (let i = q.answers.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [q.answers[i], q.answers[j]] = [q.answers[j], q.answers[i]];
    }

    // Update correctAnswer index
    q.correctAnswer = q.answers.indexOf(correctValue);
  });

  return cloned;
}

export function formatTime(time: number) {
  return `${Math.floor(time / 60)
    .toString()
    .padStart(2, "0")}:${(time % 60).toString().padStart(2, "0")}`;
}