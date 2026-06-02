import { useGameContext } from "./GameContext.jsx";

export default function GameOverModal({ onMenu }) {
  const { roomCode, setScreen, setPlayerNamesList } = useGameContext();

  const handlePlayAgain = async () => {
    await fetch(`http://localhost:8000/rooms/${roomCode}/reset`, {
      method: "POST",
    });
    setPlayerNamesList([]);
    setScreen("waiting");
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
