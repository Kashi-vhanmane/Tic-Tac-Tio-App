// import React, { useState, useEffect } from "react";
// import {
//   FaTrophy,
//   FaRedo,
//   FaUserFriends,
//   FaCrown
// } from "react-icons/fa";
// import "./App.css";

// import {
//   playClickSound,
//   playWinSound,
//   playDrawSound
// } from "./component/sound";

// const clickSound = new Audio(
//   "https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3"
// );

// const winSound = new Audio(
//   "https://assets.mixkit.co/active_storage/sfx/1435/1435-preview.mp3"
// );

// const drawSound = new Audio(
//   "https://assets.mixkit.co/active_storage/sfx/270/270-preview.mp3"
// );

// const winningPatterns = [
//   [0, 1, 2],
//   [3, 4, 5],
//   [6, 7, 8],

//   [0, 3, 6],
//   [1, 4, 7],
//   [2, 5, 8],

//   [0, 4, 8],
//   [2, 4, 6]
// ];

// function App() {
//   const [board, setBoard] = useState(Array(9).fill(""));
//   const [isXTurn, setIsXTurn] = useState(true);
//   const [winner, setWinner] = useState(null);
//   const [winningCells, setWinningCells] = useState([]);
//   const [draw, setDraw] = useState(false);

//   const [playerX, setPlayerX] = useState("Player X");
//   const [playerO, setPlayerO] = useState("Player O");

//   const [score, setScore] = useState({
//     X: 0,
//     O: 0
//   });

//   useEffect(() => {
//     checkWinner();
//   }, [board]);

//   const handleClick = (index) => {
//     if (board[index] || winner) return;

//     clickSound.currentTime = 0;
//     // clickSound.play();
//     playClickSound();

//     const newBoard = [...board];
//     newBoard[index] = isXTurn ? "X" : "O";

//     setBoard(newBoard);
//     setIsXTurn(!isXTurn);
//   };

//   const checkWinner = () => {
//     for (let pattern of winningPatterns) {
//       const [a, b, c] = pattern;

//       if (
//         board[a] &&
//         board[a] === board[b] &&
//         board[a] === board[c]
//       ) {
//         setWinner(board[a]);
//         setWinningCells(pattern);

//         //winSound.play();
//         playWinSound();

//         setScore((prev) => ({
//           ...prev,
//           [board[a]]: prev[board[a]] + 1
//         }));

//         return;
//       }
//     }

//     if (!board.includes("") && !winner) {
//       setDraw(true);
//       //drawSound.play();
//       playDrawSound();
//     }
//   };

//   const resetGame = () => {
//     setBoard(Array(9).fill(""));
//     setWinner(null);
//     setDraw(false);
//     setWinningCells([]);
//     setIsXTurn(true);
//   };

//   return (
//     <div className="container">

//       <h1 className="title">
//         🎮 Ultimate Tic Tac Toe
//       </h1>

//       <div className="players">

//         <div className="player-card">
//           <FaUserFriends />
//           <input
//             value={playerX}
//             onChange={(e) => setPlayerX(e.target.value)}
//           />
//         </div>

//         <div className="player-card">
//           <FaUserFriends />
//           <input
//             value={playerO}
//             onChange={(e) => setPlayerO(e.target.value)}
//           />
//         </div>

//       </div>

//       <div className="scoreboard">

//         <div className="score x-score">
//           ❌ {playerX}
//           <h2>{score.X}</h2>
//         </div>

//         <div className="score o-score">
//           ⭕ {playerO}
//           <h2>{score.O}</h2>
//         </div>

//       </div>

//       {!winner && !draw && (
//         <h2 className="turn">
//           {isXTurn
//             ? `❌ ${playerX}'s Turn`
//             : `⭕ ${playerO}'s Turn`}
//         </h2>
//       )}

//       <div className="board">
//         {board.map((cell, index) => (
//           <div
//             key={index}
//             onClick={() => handleClick(index)}
//             className={`cell ${
//               winningCells.includes(index)
//                 ? "winner-cell"
//                 : ""
//             }`}
//           >
//             {cell === "X" ? "❌" : cell === "O" ? "⭕" : ""}
//           </div>
//         ))}
//       </div>

//       {winner && (
//         <div className="winner-box">
//           <FaCrown className="crown" />

//           <h2>
//             🎉 Congratulations
//           </h2>

//           <h1>
//             {winner === "X"
//               ? playerX
//               : playerO}
//           </h1>

//           <p>You Won The Match!</p>
//         </div>
//       )}

//       {draw && (
//         <div className="winner-box">
//           <h2>🤝 Match Draw</h2>
//         </div>
//       )}

//       <button
//         className="restart-btn"
//         onClick={resetGame}
//       >
//         <FaRedo />
//         Play Again
//       </button>

//     </div>
//   );
// }

// export default App;



import React, {
  useState,
  useEffect
} from "react";

import { FaRedo } from "react-icons/fa";

import Board from "./components/Board";
import PlayerInput from "./components/PlayerInput";
import ScoreBoard from "./components/ScoreBoard";
import WinnerModal from "./components/WinnerModal";

import winningPatterns from "./data/winningPatterns";

import {
  playClickSound,
  playWinSound,
  playDrawSound
} from "./components/sound";

import "./App.css";

function App() {

  const [board, setBoard] =
    useState(Array(9).fill(""));

  const [isXTurn, setIsXTurn] =
    useState(true);

  const [winner, setWinner] =
    useState(null);

  const [draw, setDraw] =
    useState(false);

  const [winningCells, setWinningCells] =
    useState([]);

  const [playerX, setPlayerX] =
    useState("Player X");

  const [playerO, setPlayerO] =
    useState("Player O");

  const [score, setScore] =
    useState({
      X: 0,
      O: 0
    });

  useEffect(() => {
    checkWinner();
  }, [board]);

  const handleClick = (index) => {

    if (board[index] || winner)
      return;

    playClickSound();

    const updatedBoard = [...board];

    updatedBoard[index] =
      isXTurn ? "X" : "O";

    setBoard(updatedBoard);

    setIsXTurn(!isXTurn);
  };

  const checkWinner = () => {

    for (let pattern of winningPatterns) {

      const [a, b, c] = pattern;

      if (
        board[a] &&
        board[a] === board[b] &&
        board[a] === board[c]
      ) {

        setWinner(board[a]);

        setWinningCells(pattern);

        playWinSound();

        setScore((prev) => ({
          ...prev,
          [board[a]]:
            prev[board[a]] + 1
        }));

        return;
      }
    }

    if (
      !board.includes("") &&
      !winner
    ) {
      setDraw(true);

      playDrawSound();
    }
  };

  const resetGame = () => {

    setBoard(Array(9).fill(""));

    setWinner(null);

    setDraw(false);

    setWinningCells([]);

    setIsXTurn(true);
  };

  return (
    <div className="container">

      <h1 className="title">
        🎮 Ultimate Tic Tac Toe
      </h1>

      <PlayerInput
        playerX={playerX}
        playerO={playerO}
        setPlayerX={setPlayerX}
        setPlayerO={setPlayerO}
      />

      <ScoreBoard
        playerX={playerX}
        playerO={playerO}
        score={score}
      />

      {!winner && !draw && (
        <h2 className="turn">
          {isXTurn
            ? `❌ ${playerX}'s Turn`
            : `⭕ ${playerO}'s Turn`}
        </h2>
      )}

      <Board
        board={board}
        winningCells={winningCells}
        handleClick={handleClick}
      />

      <WinnerModal
        winner={winner}
        draw={draw}
        playerX={playerX}
        playerO={playerO}
      />

      <button
        className="restart-btn"
        onClick={resetGame}
      >
        <FaRedo />
        Play Again
      </button>

    </div>
  );
}

export default App;