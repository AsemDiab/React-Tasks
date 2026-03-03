import type { CellProp } from '../global/types';

export default function Cell({ row, col, symbol, isWinning, makeMove }: CellProp) {
  return (
    <div
      className={`cell ${symbol.toLowerCase() === 'x' ? 'x_cell' : symbol.toLowerCase() === 'o' ? 'o_cell' : ''}${isWinning ? ' winning_cell' : ''}`}
      onClick={() => {
        makeMove(row, col);
      }}
    ></div>
  );
}
