import { useState } from 'react';
import PlayerModal from './PlayerModal';
import type { ScoreBarProp } from '../global/types';

export default function ScoreBar({ scores }: ScoreBarProp) {
  const [player1Name, setPlayer1Name] = useState<string>('player 1');

  const [player2Name, setPlayer2Name] = useState<string>('player 2');

  const [playerModalIndex, setPlayerModalIndex] = useState<number>(-1);

  return (
    <div className="playersBar">
      <div className="player" id="player1">
        <h2>
          {player1Name}
          <button className="editButton" onClick={() => setPlayerModalIndex(0)}></button>
        </h2>
        <p>
          Score: <span id="score1">{scores.X}</span>
        </p>
      </div>
      <div className="player" id="player2">
        <h2>
          {player2Name}
          <button className="editButton" onClick={() => setPlayerModalIndex(1)}></button>
        </h2>
        <p>
          Score: <span id="score2">{scores.O}</span>
        </p>
      </div>
      {playerModalIndex !== -1 && (
        <PlayerModal
          currentName={playerModalIndex === 0 ? player1Name : player2Name}
          save={playerModalIndex === 0 ? setPlayer1Name : setPlayer2Name}
          close={() => {
            setPlayerModalIndex(-1);
          }}
        />
      )}
    </div>
  );
}
