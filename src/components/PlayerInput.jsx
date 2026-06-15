import React from "react";
import { FaUserFriends } from "react-icons/fa";

function PlayerInput({
  playerX,
  playerO,
  setPlayerX,
  setPlayerO
}) {
  return (
    <div className="players">

      <div className="player-card">
        <FaUserFriends />
        <input
          value={playerX}
          onChange={(e) =>
            setPlayerX(e.target.value)
          }
        />
      </div>

      <div className="player-card">
        <FaUserFriends />
        <input
          value={playerO}
          onChange={(e) =>
            setPlayerO(e.target.value)
          }
        />
      </div>

    </div>
  );
}

export default PlayerInput;