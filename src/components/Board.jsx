import React from "react";
import Cell from "./Cell";

function Board({
  board,
  winningCells,
  handleClick
}) {
  return (
    <div className="board">
      {board.map((cell, index) => (
        <Cell
          key={index}
          value={cell}
          isWinner={winningCells.includes(index)}
          onClick={() => handleClick(index)}
        />
      ))}
    </div>
  );
}

export default Board;