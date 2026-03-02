import type { RefObject } from 'react';
import ScoreBar from '../components/ScoreBar';

export type CellProp = {
  row: number;
  col: number;
  symbol: string;
  isWinning: boolean;
  ref: RefObject<HTMLDivElement | null>;
  makeMove: (row: number, col: number) => void;
};

export type GridBoardProp = {
  board: string[][];
  gameState: GameStatus;
  winningCells: [number, number][];
  reset: () => void;
  makeMove: (row: number, col: number) => void;
};

export type LineProp = {
  left: number;
  top: number;
  angle: number;
  width: number;
  gameState: GameStatus;
};

export type PlayerModalProp = {
  currentName: string;
  save: (newName: string) => void;
  close: () => void;
};

export type TitleProp = { title: string };

export type Move = {
  row: number;
  col: number;
  player: string;
};
export type GameStatus = 'playing' | 'X wins' | 'O wins' | 'draw';

export type ScoreBarProp = {
  scores: { X: number; O: number };
};
