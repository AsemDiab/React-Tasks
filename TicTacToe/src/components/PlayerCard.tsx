import type { PlayerCardProp } from '../global/types';

export default function PlayerCard({ name, score, onEdit }: PlayerCardProp) {
  return (
    <div className="player" id="player1">
      <h2>
        {name}
        <button className="editButton" onClick={onEdit}></button>
      </h2>
      <p>
        Score: <span id="score1">{score}</span>
      </p>
    </div>
  );
}
