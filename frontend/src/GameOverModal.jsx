export default function GameOverModal({ onPlayAgain, onMenu }) {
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
            onClick={onPlayAgain}
          >
            Play Again
          </button>
        </div>
      </div>
    </div>
  );
}
