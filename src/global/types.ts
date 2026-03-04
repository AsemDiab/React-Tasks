export type BlockerProps = {
  children: React.ReactNode;
};

export type StartModalProp = {
  onStart: (data: { difficulty: DifficultyType; name: string }) => void;
  username: string;
};
export type DifficultyType = "easy" | "medium" | "hard";
export type QuizStateType = "preStart" | "started" | "finished";
export type Question = {
  question: string;
  answers: string[];
  correctAnswer: number;
};

export type CardProp = {
  content: string;
  onClick: () => void;
  state: AnswerState;
  disabled: boolean;
};

export type AnswerState = "correct" | "" | "wrong";

export type ResultFormProp = {
  name: string;
  score: number;
  totalQuestion: number;
  difficulty: DifficultyType;
  onReplay: () => void;
};
