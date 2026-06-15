import React from "react";

function Cell({ value, onClick, isWinner }) {
  return (
    <div
      onClick={onClick}
      className={`cell ${isWinner ? "winner-cell" : ""}`}
    >
      {value === "X" ? "❌" : value === "O" ? "⭕" : ""}
    </div>
  );
}

export default Cell;