import { useEffect, useRef, useState, type RefObject } from "react";
import ResetBlocker from "./ResetBlocker";
import Line, { type LineProp } from "./Line";
import Cell from "./Cell";
import logicManager, { type GameStatus, type Move } from "../utils/LogicManager";

type GridBoardProp = {
  board: string[][];
  gameState: GameStatus;
  winningCells[]:
  setGameState:(newState:GameStatus)=>void,
  setBoard:(newBoard:string[][])=>void,

};
export default function GridBoard({ board,setBoard, gameState,setGameState }: GridBoardProp) {
  
  const cells:(RefObject<HTMLDivElement|null>)[][]=[
    [useRef<HTMLDivElement>(null),useRef<HTMLDivElement>(null),useRef<HTMLDivElement>(null)],
    [useRef<HTMLDivElement>(null),useRef<HTMLDivElement>(null),useRef<HTMLDivElement>(null),],
    [useRef<HTMLDivElement>(null),useRef<HTMLDivElement>(null),useRef<HTMLDivElement>(null),]
  ]
  const [lineProp,setLineProp]=useState<LineProp>({width:0,left:0,top:0,angle:0,gameState})

  useEffect(()=>{
    logicManager.setWinningCells=setWinningCells
  },[])

  useEffect(()=>{
    if(!winningCells.length) return
    const elem=cells[winningCells[0][0]][winningCells[0][1]].current;
    const elem1=cells[winningCells[1][0]][winningCells[1][1]].current;
    const elem2=cells[winningCells[2][0]][winningCells[2][1]].current;

    console.log(elem ,elem2 ,elem1)
    if(!elem ||!elem2 ||!elem1) return
    console.log("calc")
      const slope =
    (elem2.offsetTop - elem.offsetTop) / (elem2.offsetLeft - elem.offsetLeft);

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
    Math.sqrt(Math.pow(rect2.x - rect.x, 2) + Math.pow(rect2.y - rect.y, 2)) +
    rect.width / 2; //+"px";


  const angle = Math.atan(slope) * (180 / Math.PI);

  setLineProp({
    width,angle,top:rect1.y + rect1.height / 2 - 5 ,left: rect1.x + rect1.width / 2 - width / 2 ,gameState
  })

  console.log({
    width,angle,top:rect1.y + rect1.height / 2 - 5 ,left: rect1.x + rect1.width / 2 - width / 2 
  })
  },[winningCells,gameState])



  

  const isWinning=(row:number,col:number)=>{
    for(let i=0;i<winningCells.length;i++)
      if(winningCells[i][0]==row&&winningCells[i][1]==col) return true
    return false
  }

  const incrementTurn=()=> {
    turns.current++;
    if (turns.current === 9 && gameState === "playing") {
      setGameState("draw");
    }
  }

   const checkWinner=(lastMove: Move,board:string[][]): boolean=> {
    // Check rows
    const winCells:[number,number][]=[]

    if (board[lastMove.row].every((cell) => cell === lastMove.player)) {
      for (let colIndex = 0; colIndex < 3; colIndex++)
        winCells.push([lastMove.row, colIndex]);
      
      setWinningCells([...winCells])
      return true;
    }

    if (board.every((row) => row[lastMove.col] === lastMove.player)) {
      for (let rowIndex = 0; rowIndex < 3; rowIndex++) {
        winCells.push([rowIndex, lastMove.col]);
      }

      setWinningCells(winCells)
      return true;
    }

    if (
      lastMove.row === lastMove.col &&
      board[0][0] === lastMove.player &&
      board[1][1] === lastMove.player &&
      board[2][2] === lastMove.player
    ) {
      board.forEach((_, index) => {
        winCells.push([index, index]);
      
      setWinningCells(winCells)});
      return true;
    }

    if (
      lastMove.row + lastMove.col === 2 &&
      board[0][2] === lastMove.player &&
      board[1][1] === lastMove.player &&
      board[2][0] === lastMove.player
    ) {
      board.forEach((_, index) => {
        winCells.push([index, 2 - index]);
      });

      setWinningCells(winCells)
      return true;
    }

    return false;
  }


  const makeMove=(row:number,col:number)=>{
      if (gameState !== "playing") return;
      if (board[row][col] !== "") return;
      const newBoard=structuredClone(board)
      newBoard[row][col]=currentPlayer.current
      setBoard(newBoard)
      incrementTurn()
  
      
      const move: Move = {
              row,
              col,
              player: currentPlayer.current,
            };

            console.log(checkWinner(move,newBoard))
  
            if(checkWinner(move,board)){
              
                setGameState(currentPlayer.current === "X" ? "X wins" : "O wins");
                
  
            }
            else{
              
              currentPlayer.current =
                currentPlayer.current === "X" ? "O" : "X";
            }
  
             if (
              turns.current === 9 &&
              gameState=== "playing"
            ) {
              setGameState( "draw");
            }

            
      
      
    }

  return (
    <div className="grid" >
      {gameState !== "playing" && <ResetBlocker />}
      {gameState !== "playing" && gameState!=="draw" && <Line width={lineProp.width} angle={lineProp.angle} left={lineProp.left} top={lineProp.top} gameState={gameState} />}

      {board.map((rowContent, rowIndex) => {
        return rowContent.map((cell, colIndex) => (
          <Cell
            key={`cell_${rowIndex}_${colIndex}`}
            row={rowIndex}
            col={colIndex}
            symbol={cell}
            isWinning={isWinning(rowIndex,colIndex)}
            ref={cells[rowIndex][colIndex]}
            makeMove={makeMove}
          />
        ));
      })}
    </div>
  );
}
