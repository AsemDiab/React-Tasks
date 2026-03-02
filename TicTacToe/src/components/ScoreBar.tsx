import React, { useEffect, useState } from 'react'
import logicManager from '../utils/LogicManager'
import PlayerModal from './PlayerModal';

export default function ScoreBar() {
  const [player1Name,setPlayer1Name]=useState<string>("player 1")
  const [player1Score,setPlayer1Score]=useState<number>(0)
  
  const [player2Name,setPlayer2Name]=useState<string>("player 2")
  const [player2Score,setPlayer2Score]=useState<number>(0)

  const [playerModalIndex,setPlayerModalIndex]=useState<number>(-1)


  useEffect(()=>{
    logicManager.setPlayer1Score=setPlayer1Score;
    logicManager.setPlayer2Score=setPlayer2Score;
  })

  return (
    <div className="playersBar">
        <div className="player" id="player1">
            <h2>{player1Name}<button  className="editButton" onClick={()=>setPlayerModalIndex(0)}></button></h2>
            <p>Score: <span id="score1">{player1Score}</span></p>
        </div>
        <div className="player" id="player2">
            <h2>{player2Name}<button  className="editButton" onClick={()=>setPlayerModalIndex(1)}></button></h2>
            <p>Score: <span id="score2">{player2Score}</span></p>
        </div>
        {playerModalIndex!==-1&&(<PlayerModal currentName={playerModalIndex===0?player1Name:player2Name} save={playerModalIndex===0?setPlayer1Name:setPlayer2Name} close={()=>{setPlayerModalIndex(-1)}} />)}
    </div>
  )
}
