import { useState } from "react";

export default function JoinRoomModal({ onClose, handleJoinRoom }) {
  const [code, setCode] = useState("");
  const [username, setUsername] = useState("");

  return (
    // darkened backdrop covers the whole screen
    <div className="wc-modal-backdrop">
      <div className="wc-modal">
        <div className="wc-modal-head">
          <h2>Join a room</h2>
        </div>

        <label className="wc-label">Pick a username (optional)</label>
        <input
          className="wc-field"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Enter a username..."
        />

        <label className="wc-label" style={{ marginTop: "12px" }}>
          Room code
        </label>
        <input
          className="wc-field wc-field-center wc-field-big" // wc-field-big: large spaced font for 6-char code
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="XXXXXX"
          maxLength={6}
        />

        <div className="wc-modal-actions">
          <button className="wc-btn wc-btn-ghost wc-btn-md" onClick={onClose}>
            Cancel
          </button>
          <button
            className="wc-btn wc-btn-primary wc-btn-md"
            onClick={() => handleJoinRoom(code, username)}
          >
            Join
          </button>
        </div>
      </div>
    </div>
  );
}
