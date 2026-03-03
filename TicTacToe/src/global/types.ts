export type CellProp = {
  row: number;
  col: number;
  symbol: string;
  isWinning: boolean;
  makeMove: (row: number, col: number) => void;
};

export type GridBoardProp = {
  board: string[][];
  gameState: GameStatus;
  winningCells: [number, number][];
  reset: () => void;
  makeMove: (row: number, col: number) => void;
};

export type PlayerModalProp = {
  currentName: string;
  save: (newName: string) => void;
  close: () => void;
};

export type PlayerCardProp = {
  name: string;
  score: number;
  onEdit: () => void;
};

export type Move = {
  row: number;
  col: number;
  player: string;
};
export type GameStatus = 'playing' | 'X wins' | 'O wins' | 'draw';

export type ScoreBarProp = {
  scores: { X: number; O: number };
};
