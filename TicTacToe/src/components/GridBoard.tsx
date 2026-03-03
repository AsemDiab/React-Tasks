import { useCallback } from 'react';
import Cell from './Cell';
import type { GridBoardProp } from '../global/types';

export default function GridBoard({
  board,
  makeMove,
  gameState,
  reset,
  winningCells,
}: GridBoardProp) {
  const isWinning = useCallback((row: number, col: number) =>
    winningCells.some(([r, c]) => r === row && c === col), [winningCells]);

  return (
    <div className="grid">
      {gameState !== 'playing' && (
        <div id="blocker">
          <button id="resetButton" onClick={reset}>
            Reset Game
          </button>
        </div>
      )}

      {board.map((rowContent, rowIndex) => {
        return rowContent.map((cell, colIndex) => (
          <Cell
            key={`cell_${rowIndex}_${colIndex}`}
            row={rowIndex}
            col={colIndex}
            symbol={cell}
            isWinning={isWinning(rowIndex, colIndex)}
            makeMove={makeMove}
          />
        ));
      })}
    </div>
  );
}
