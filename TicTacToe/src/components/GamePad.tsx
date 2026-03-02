import  { useEffect, useState } from 'react'
import Title from './Title'
import GridBoard from './GridBoard'
import ScoreBar from './ScoreBar'
import logicManager, { type GameStatus } from '../utils/LogicManager'

export default function GamePad() {

  const [board,setBoard]=useState<string[][]>(logicManager.board)
  const [gameState,setGameState]=useState<GameStatus>(logicManager.gameState)



  const [winningCells,setWinningCells]=useState<[number,number][]>(logicManager.winningCells)
    const turns=useRef<number>(0);
    const currentPlayer=useRef<"X"|"O">("X");
    
  
  useEffect(()=>{
  logicManager.UpdateBoard=setBoard
  logicManager.UpdateState=setGameState

  },[])
  
  const reset=()=>{
    setBoard( [
      ["", "", ""],
      ["", "", ""],
      ["", "", ""],
    ]);
    setGameState("playing");
    setWinningCells([]);
    currentPlayer.current = "X";
    turns.current = 0;
 
  }
  return (
    <div className="gamePad">
    <Title title={gameState==="playing"?"Tic Tac Toe":gameState}/>
    <GridBoard board={board} setBoard={(newBoard:string[][])=>setBoard(newBoard)} gameState={gameState} setGameState={(newState:GameStatus)=>setGameState(newState)} />
    <ScoreBar/>
    </div>
  )
}
