import { useState } from 'react';
import PlayerModal from './PlayerModal';
import type { ScoreBarProp } from '../global/types';
import PlayerCard from './PlayerCard';

export default function ScoreBar({ scores }: ScoreBarProp) {
  const [player1Name, setPlayer1Name] = useState<string>('player 1');

  const [player2Name, setPlayer2Name] = useState<string>('player 2');

  const [playerModalIndex, setPlayerModalIndex] = useState<0 | 1 | null>(null);

  return (
    <div className="playersBar">
      <PlayerCard name={player1Name} score={scores.X} onEdit={() => setPlayerModalIndex(0)} />
      <PlayerCard name={player2Name} score={scores.O} onEdit={() => setPlayerModalIndex(1)} />

      {playerModalIndex !== null && (
        <PlayerModal
          currentName={playerModalIndex === 0 ? player1Name : player2Name}
          save={playerModalIndex === 0 ? setPlayer1Name : setPlayer2Name}
          close={() => {
            setPlayerModalIndex(null);
          }}
        />
      )}
    </div>
  );
}
