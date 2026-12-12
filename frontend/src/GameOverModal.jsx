import { useGameContext } from "./GameContext.jsx";
import { reasonToText } from "./reasons.js";

export default function GameOverModal({ onMenu }) {
  const { roomCode, setScreen, playerId, reasonToText } =
    useGameContext();
  
  const handlePlayAgain = async () => {
    setScreen("waiting");

    const res = await fetch(
      `http://localhost:8000/rooms/${roomCode}/reset?id=${playerId}`,
      { method: "POST" },
    );
    const data = await res.json();

    if (data.status === "cannot_restart") {
      showToast(reasonToText(data.reason), false);
    }
  };

  return (
    <div className="wc-modal-backdrop">
      <div className="wc-modal">
        <div className="wc-modal-head">
          <h2>Game Over!</h2>
        </div>
        <div className="wc-modal-actions">
          <button className="wc-btn wc-btn-ghost wc-btn-md" onClick={onMenu}>
            Menu
          </button>
          <button
            className="wc-btn wc-btn-primary wc-btn-md"
            onClick={handlePlayAgain}
          >
            Play Again
          </button>
        </div>
      </div>
    </div>
  );
}