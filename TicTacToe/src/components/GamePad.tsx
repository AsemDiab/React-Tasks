import { useEffect, useState } from 'react';
import Title from './Title';
import GridBoard from './GridBoard';
import ScoreBar from './ScoreBar';
import type { GameStatus, Move } from '../global/types';

export default function GamePad() {
  const [board, setBoard] = useState<string[][]>([]);
  const [gameState, setGameState] = useState<GameStatus>('playing');
  const [turns, setTurns] = useState(0);
  const [winningCells, setWinningCells] = useState<[number, number][]>([]);
  const [scores, setScores] = useState<{ X: number; O: number }>({ X: 0, O: 0 });

  const reset = () => {
    setBoard([
      ['', '', ''],
      ['', '', ''],
      ['', '', ''],
    ]);
    setGameState('playing');
    setWinningCells([]);
    setTurns(0);
  };

  const incrementTurn = () => {
    setTurns((prev) => prev + 1);
    if (turns === 9 && gameState === 'playing') {
      setGameState('draw');
    }
  };

  const checkWinner = (lastMove: Move, newBoard: string[][]): boolean => {
    const winCells: [number, number][] = [];
    console.log(board);
    console.log(lastMove);
    if (newBoard[lastMove.row].every((cell) => cell === lastMove.player)) {
      for (let colIndex = 0; colIndex < 3; colIndex++) winCells.push([lastMove.row, colIndex]);
      setWinningCells(winCells);

      return true;
    }

    if (newBoard.every((row) => row[lastMove.col] === lastMove.player)) {
      for (let rowIndex = 0; rowIndex < 3; rowIndex++) {
        winCells.push([rowIndex, lastMove.col]);
      }

      setWinningCells(winCells);
      return true;
    }

    if (
      lastMove.row === lastMove.col &&
      newBoard[0][0] === lastMove.player &&
      newBoard[1][1] === lastMove.player &&
      newBoard[2][2] === lastMove.player
    ) {
      newBoard.forEach((_, index) => {
        winCells.push([index, index]);
      });
      setWinningCells(winCells);

      return true;
    }

    if (
      lastMove.row + lastMove.col === 2 &&
      newBoard[0][2] === lastMove.player &&
      newBoard[1][1] === lastMove.player &&
      newBoard[2][0] === lastMove.player
    ) {
      newBoard.forEach((_, index) => {
        winCells.push([index, 2 - index]);
      });

      setWinningCells(winCells);
      return true;
    }

    return false;
  };

  const makeMove = (row: number, col: number) => {
    console.log(turns);
    if (gameState !== 'playing') return;
    if (board[row][col] !== '') return;
    const newBoard = structuredClone(board);
    newBoard[row][col] = turns % 2 ? 'O' : 'X';
    setBoard(newBoard);

    const move: Move = {
      row,
      col,
      player: turns % 2 ? 'O' : 'X',
    };

    console.log(checkWinner(move, newBoard));
    if (checkWinner(move, newBoard)) {
      setGameState(turns % 2 ? 'O wins' : 'X wins');
      if (turns % 2) setScores({ ...scores, X: scores.X + 1 });
      else setScores({ ...scores, X: scores.O + 1 });
    } else {
      incrementTurn();
    }

    if (turns === 8 && gameState === 'playing') {
      setGameState('draw');
    }
  };

  useEffect(() => {
    function reset1() {
      setBoard([
        ['', '', ''],
        ['', '', ''],
        ['', '', ''],
      ]);
      setGameState('playing');
      setWinningCells([]);
      setTurns(0);
    }
    reset1();
  }, []);

  return (
    <div className="gamePad">
      <Title title={gameState === 'playing' ? 'Tic Tac Toe' : gameState} />
      <GridBoard
        board={board}
        gameState={gameState}
        reset={() => reset()}
        makeMove={makeMove}
        winningCells={winningCells}
      />
      <ScoreBar scores={scores} />
    </div>
  );
}
