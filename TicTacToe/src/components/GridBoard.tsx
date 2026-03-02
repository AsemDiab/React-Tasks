import { useEffect, useRef, useState, type RefObject } from 'react';
import ResetBlocker from './ResetBlocker';
import Cell from './Cell';
import type { GridBoardProp, LineProp } from '../global/types';
import Line from './Line';

function FindTheLine(
  winningCells: [number, number][],
  cells: RefObject<HTMLDivElement | null>[][],
) {
  if (!winningCells.length) return;
  const elem = cells[winningCells[0][0]][winningCells[0][1]].current;
  const elem1 = cells[winningCells[1][0]][winningCells[1][1]].current;
  const elem2 = cells[winningCells[2][0]][winningCells[2][1]].current;

  if (!elem || !elem2 || !elem1) return;
  const slope = (elem2.offsetTop - elem.offsetTop) / (elem2.offsetLeft - elem.offsetLeft);

  const rect = {
    x: elem.offsetLeft,
    y: elem.offsetTop,
    width: elem.offsetWidth,
    height: elem.offsetHeight,
  };

  const rect2 = {
    x: elem2.offsetLeft,
    y: elem2.offsetTop,
    width: elem2.offsetWidth,
    height: elem2.offsetHeight,
  };
  const rect1 = {
    x: elem1.offsetLeft,
    y: elem1.offsetTop,
    width: elem1.offsetWidth,
    height: elem1.offsetHeight,
  };

  const width =
    Math.sqrt(Math.pow(rect2.x - rect.x, 2) + Math.pow(rect2.y - rect.y, 2)) + rect.width / 2; //+"px";

  const angle = Math.atan(slope) * (180 / Math.PI);

  return {
    width,
    angle,
    top: rect1.y + rect1.height / 2 - 5,
    left: rect1.x + rect1.width / 2 - width / 2,
  };
}

export default function GridBoard({
  board,
  makeMove,
  gameState,
  reset,
  winningCells,
}: GridBoardProp) {
  const cells: RefObject<HTMLDivElement | null>[][] = [
    [useRef<HTMLDivElement>(null), useRef<HTMLDivElement>(null), useRef<HTMLDivElement>(null)],
    [useRef<HTMLDivElement>(null), useRef<HTMLDivElement>(null), useRef<HTMLDivElement>(null)],
    [useRef<HTMLDivElement>(null), useRef<HTMLDivElement>(null), useRef<HTMLDivElement>(null)],
  ];

  const { width, left, top, angle } =
    gameState !== 'playing' && gameState !== 'draw'
      ? FindTheLine(winningCells, cells)
      : { width: 0, top: 0, left: 0, angle: 0 };
  console.log(winningCells);
  // useEffect(() => {
  //   if (!winningCells.length) return;
  //   const elem = cells[winningCells[0][0]][winningCells[0][1]].current;
  //   const elem1 = cells[winningCells[1][0]][winningCells[1][1]].current;
  //   const elem2 = cells[winningCells[2][0]][winningCells[2][1]].current;

  //   console.log(elem, elem2, elem1);
  //   if (!elem || !elem2 || !elem1) return;
  //   console.log('calc');
  //   const slope = (elem2.offsetTop - elem.offsetTop) / (elem2.offsetLeft - elem.offsetLeft);

  //   const rect = {
  //     x: elem.offsetLeft,
  //     y: elem.offsetTop,
  //     width: elem.offsetWidth,
  //     height: elem.offsetHeight,
  //   };

  //   const rect2 = {
  //     x: elem2.offsetLeft,
  //     y: elem2.offsetTop,
  //     width: elem2.offsetWidth,
  //     height: elem2.offsetHeight,
  //   };
  //   const rect1 = {
  //     x: elem1.offsetLeft,
  //     y: elem1.offsetTop,
  //     width: elem1.offsetWidth,
  //     height: elem1.offsetHeight,
  //   };

  //   const width =
  //     Math.sqrt(Math.pow(rect2.x - rect.x, 2) + Math.pow(rect2.y - rect.y, 2)) + rect.width / 2; //+"px";

  //   const angle = Math.atan(slope) * (180 / Math.PI);

  //   setLineProp({
  //     width,
  //     angle,
  //     top: rect1.y + rect1.height / 2 - 5,
  //     left: rect1.x + rect1.width / 2 - width / 2,
  //     gameState,
  //   });

  //   console.log({
  //     width,
  //     angle,
  //     top: rect1.y + rect1.height / 2 - 5,
  //     left: rect1.x + rect1.width / 2 - width / 2,
  //   });
  // }, [winningCells, gameState]);

  const isWinning = (row: number, col: number) => {
    for (let i = 0; i < winningCells.length; i++)
      if (winningCells[i][0] == row && winningCells[i][1] == col) return true;
    return false;
  };

  return (
    <div className="grid">
      {gameState !== 'playing' && <ResetBlocker reset={() => reset()} />}
      {gameState !== 'playing' && gameState !== 'draw' && (
        <Line width={width} angle={angle} left={left} top={top} gameState={gameState} />
      )}

      {board.map((rowContent, rowIndex) => {
        return rowContent.map((cell, colIndex) => (
          <Cell
            key={`cell_${rowIndex}_${colIndex}`}
            row={rowIndex}
            col={colIndex}
            symbol={cell}
            isWinning={isWinning(rowIndex, colIndex)}
            ref={cells[rowIndex][colIndex]}
            makeMove={makeMove}
          />
        ));
      })}
    </div>
  );
}
