import ResetBlocker from './ResetBlocker';
import Cell from './Cell';
import type { GridBoardProp } from '../global/types';

export default function GridBoard({
  board,
  makeMove,
  gameState,
  reset,
  winningCells,
}: GridBoardProp) {
  const isWinning = (row: number, col: number) => {
    for (let i = 0; i < winningCells.length; i++)
      if (winningCells[i][0] == row && winningCells[i][1] == col) return true;
    return false;
  };

  return (
    <div className="grid">
      {gameState !== 'playing' && <ResetBlocker reset={() => reset()} />}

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
