import React from "react";
import replay from "../assets/replay.png";
export default function ResultModal() {
  return (
    <div className="modal resultForm">
      <div className="result">
        Score: <span>15/20</span>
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
            <tr>
              <td>1</td>
              <td>Asem</td>
              <td>20/20</td>
            </tr>
            <tr>
              <td>2</td>
              <td>Osama</td>
              <td>15/20</td>
            </tr>
          </tbody>
        </table>
      </div>

      <button className="replayButton button">
        replay <img src={replay} />
      </button>
    </div>
  );
}
