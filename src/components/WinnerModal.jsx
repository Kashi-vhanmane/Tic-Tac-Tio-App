import React from "react";
import { FaCrown } from "react-icons/fa";

function WinnerModal({
  winner,
  draw,
  playerX,
  playerO
}) {
  if (draw) {
    return (
      <div className="winner-box">
        <h2>🤝 Match Draw</h2>
      </div>
    );
  }

  if (!winner) return null;

  return (
    <div className="winner-box">

      <FaCrown className="crown" />

      <h2>🎉 Congratulations</h2>

      <h1>
        {winner === "X"
          ? playerX
          : playerO}
      </h1>

      <p>You Won The Match!</p>

    </div>
  );
}

export default WinnerModal;