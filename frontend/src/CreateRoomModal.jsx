import { useState } from "react";

export default function CreateRoomModal({ onClose, onCreateRoom }) {
  const [username, setUsername] = useState("");

  return (
    <div className="wc-modal-backdrop">
      <div className="wc-modal">
        <div className="wc-modal-head">
          <h2>Create a room</h2>
        </div>
        <label className="wc-label">Pick a username (optional)</label>
        <input
          className="wc-field"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Enter a username..."
        />
        <div className="wc-modal-actions">
          <button className="wc-btn wc-btn-ghost wc-btn-md" onClick={onClose}>
            Cancel
          </button>
          <button
            className="wc-btn wc-btn-primary wc-btn-md"
            onClick={() => onCreateRoom(username)}
          >
            Create
          </button>
        </div>
      </div>
    </div>
  );
}