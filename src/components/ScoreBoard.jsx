import React from "react";

function ScoreBoard({
  playerX,
  playerO,
  score
}) {
  return (
    <div className="scoreboard">

      <div className="score x-score">
        ❌ {playerX}
        <h2>{score.X}</h2>
      </div>

      <div className="score o-score">
        ⭕ {playerO}
        <h2>{score.O}</h2>
      </div>

    </div>
  );
}

export default ScoreBoard;