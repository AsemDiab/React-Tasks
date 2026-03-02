import { type RefObject } from "react";
type CellProp = {
  row: number;
  col: number;
  symbol: string;
  isWinning: boolean;
  ref: RefObject<HTMLDivElement | null>;
  makeMove: (row: number, col: number) => void;
};
export default function Cell({ row, col, symbol, isWinning, ref,makeMove }: CellProp) {
  return (
    <div
      className={
        "cell " +
        (symbol.toLocaleLowerCase() == "x"
          ? " x_cell"
          : symbol.toLocaleLowerCase() == "o"
            ? " o_cell"
            : "") +
        (isWinning ? " winning_cell" : "")
      }
      onClick={() => {
        makeMove(row, col);
      }}
      ref={ref}
    ></div>
  );
}
