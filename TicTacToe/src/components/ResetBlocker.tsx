import React from 'react'
import logicManager from '../utils/LogicManager'

export default function ResetBlocker() {
  return (
                <div id="blocker"><button id="resetButton" onClick={()=>logicManager.reset()}>Reset Game</button></div>
  )
}
