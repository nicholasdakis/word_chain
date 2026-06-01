import { useState, useEffect } from "react";
import { useGameContext } from "./GameContext.jsx";

export default function GameRoom() {
  const [word, setWord] = useState("");
  const [toast, setToast] = useState(null);
  const [toastKey, setToastKey] = useState(0);

  const { setScreen, onMessageHandler, playerNamesList, playerId, ws } =
    useGameContext();

  useEffect(() => {
    onMessageHandler.current = (msg) => {
      let message;
      let ok;
      if (msg.valid) {
        message = `✓ ${msg.word}`;
        ok = true;
      } else {
        if (msg.reason === "invalid_word") message = "Not a valid word.";
        else if (msg.reason === "already_used") message = "Word already used.";
        else if (msg.reason === "wrong_starting_letter")
          message = "Wrong starting letter.";
        else if (msg.reason === "not_your_turn")
          message = "It is not your turn.";
        ok = false;
      }
      setToast({ message, ok });
      setToastKey((k) => k + 1); // forces the animation to re-render
    };
    return () => {
      onMessageHandler.current = null;
    };
  }, [onMessageHandler]);

  const submitWord = () => {
    if (!word.trim() || !ws.current || ws.current.readyState !== WebSocket.OPEN)
      return;
    setWord("");
    ws.current.send(
      JSON.stringify({
        type: "submitted_word",
        submitted_word: word,
        submitted_by: playerId,
      }),
    );
  };

  return (
    <div className="wc-screen wc-game">
      {/* top bar */}
      <div className="wc-game-bar">
        <h1 className="wc-title wc-title-sm">WordChain</h1>
        <button className="wc-leave" onClick={() => setScreen("menu")}>
          ←
        </button>
      </div>

      {playerNamesList.length > 0 && (
        <p className="wc-subtitle">
          Players: <b>{playerNamesList.join(", ")}</b>
        </p>
      )}

      {/* toast feedback */}
      <div className="wc-toast-slot">
        {toast && (
          <span
            key={toastKey}
            className={`wc-toast ${toast.ok ? "wc-toast-ok" : "wc-toast-bad"}`}
          >
            {toast.message}
          </span>
        )}
      </div>

      {/* word input */}
      <div className="wc-input-row">
        <input
          className="wc-field"
          value={word}
          onChange={(e) => setWord(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && submitWord()}
          placeholder="Type a word…"
        />
        <button
          className="wc-btn wc-btn-primary wc-btn-md"
          onClick={submitWord}
        >
          Send
        </button>
      </div>
    </div>
  );
}
