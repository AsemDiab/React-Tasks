import React, { useEffect, useState } from "react";
import replay from "../assets/replay.png";
import type { ResultFormProp } from "../global/types";
import type { DifficultyType } from "../global/types";

function buildLeaderBoard(
  difficulty: DifficultyType,
  score: number,
  name: string,
) {
  let leaderBoard: { name: string; score: number }[];

  switch (difficulty) {
    case "medium":
      leaderBoard =
        JSON.parse(localStorage.getItem("mediumLeaderboard") ?? "[]") ?? [];
      break;
    case "hard":
      leaderBoard =
        JSON.parse(localStorage.getItem("hardLeaderboard") ?? "[]") ?? [];
      break;
    default:
      leaderBoard =
        JSON.parse(localStorage.getItem("easyLeaderboard") ?? "[]") ?? [];
  }
  let index = -1;
  let result = [];

  for (let i = 0; i < leaderBoard?.length; i++) {
    if (leaderBoard[i].score < score && index === -1) {
      result.push({ name, score });
      index = i;
    }
    result.push(leaderBoard[i]);
  }

  if (result.length === 0 || index === -1) result.push({ name, score });
  result = result.slice(0, 10);

  return result;
}
export default function ResultModal({
  name,
  score,
  difficulty,
  totalQuestion,
  onReplay,
}: ResultFormProp) {
  const [result, setResult] = useState<{ name: string; score: number }[]>([]);
  const [hasBuilt, setHasBuilt] = useState(false);
  useEffect(() => {
    setResult(buildLeaderBoard(difficulty, score, name));
    return () => {
      switch (difficulty) {
        case "medium":
          localStorage.setItem("mediumLeaderboard", JSON.stringify(result));
          break;
        case "hard":
          localStorage.setItem("hardLeaderboard", JSON.stringify(result));
          break;
        default:
          localStorage.setItem("easyLeaderboard", JSON.stringify(result));
      }
    };
  }, []);
  console.log(result);
  return (
    <div className="modal resultForm">
      <div className="result">
        Score: <span>{`${score * totalQuestion}/${totalQuestion}`}</span>
      </div>
      <div className="leaderboard">
        <div className="leaderBoardHeader">Leaderboard</div>
        <table className="leaderBoard_Table">
          <thead>
            <tr>
              <th>order</th>
              <th>Name</th>
              <th>Result</th>
            </tr>
          </thead>
          <tbody>
            {result.map((result, index) => (
              <tr key={`leader-order-${index}`}>
                <td>{index + 1}</td>
                <td>{result.name}</td>
                <td>{`${result.score * totalQuestion}/${totalQuestion}`}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <button className="replayButton button" onClick={onReplay}>
        replay <img src={replay} />
      </button>
    </div>
  );
}
