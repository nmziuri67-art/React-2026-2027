import { useState } from "react";

export default function Player({ name, symbol }) {
  const [isediting, setisEditing] = useState(false);

  function handleEditClick() {
    setisEditing(true);
  }

  return (
    <li>
      <span className="player">
        <span className="player-name">{name}</span>
        <span className="player-symbol">{symbol}</span>
      </span>
      <button onClick={handleEditClick}>{isediting ? "Save" : "Edit"}</button>
    </li>
  );
}
