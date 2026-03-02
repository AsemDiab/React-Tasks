import type { CellProp } from '../global/types';

export default function Cell({ row, col, symbol, isWinning, makeMove }: CellProp) {
  return (
    <div
      className={
        'cell ' +
        (symbol.toLocaleLowerCase() == 'x'
          ? ' x_cell'
          : symbol.toLocaleLowerCase() == 'o'
            ? ' o_cell'
            : '') +
        (isWinning ? ' winning_cell' : '')
      }
      onClick={() => {
        makeMove(row, col);
      }}
    ></div>
  );
}
