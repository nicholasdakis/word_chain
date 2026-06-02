import { useState } from "react";
import JoinRoomModal from "./JoinRoomModal.jsx";
import SetUsernameModal from "./CreateRoomModal.jsx";
import { useGameContext } from "./GameContext.jsx";

export default function Menu() {
  const { setScreen, setRoomCode, setLocalUsername, setPlayerNamesList } = useGameContext();
  const [showJoinRoomPopup, setJoinRoomPopup] = useState(false);
  const [showUsernamePopup, setShowUsernamePopup] = useState(false);

  const handleSetUsername = async (username) => {
    setShowUsernamePopup(false);
    setLocalUsername(username);
    await handleCreateRoom();
  };

  const handleCreateRoom = async () => {
    try {
      const response = await fetch("http://localhost:8000/rooms", {
        method: "POST",
      });
      if (response.ok) {
        const code = await response.json();
        setRoomCode(code);
        setPlayerNamesList([]);
        setScreen("waiting");
      }
    } catch (e) {
      console.log(e);
    }
  };

  const handleJoinRoom = async (inputCode, username) => {
    try {
      const response = await fetch(`http://localhost:8000/rooms/${inputCode}`);
      if (response.ok) {
        setLocalUsername(username);
        setRoomCode(inputCode);
        setPlayerNamesList([]);
        setScreen("waiting");
      }
    } catch (e) {}
  };

  return (
    <div className="wc-screen wc-home">
      {showUsernamePopup && (
        <SetUsernameModal
          onClose={() => setShowUsernamePopup(false)}
          handleSetUsername={handleSetUsername}
        />
      )}
      {showJoinRoomPopup && (
        <JoinRoomModal
          onClose={() => setJoinRoomPopup(false)}
          handleJoinRoom={handleJoinRoom}
        />
      )}
      <div className="wc-home-top">
        <img
          src="wordchain_logo.svg"
          alt="WordChain logo"
          style={{ width: "120px" }}
        />
        <h1 className="wc-title">WordChain</h1>
        <p className="wc-subtitle">
          Each word must start with the last letter of the previous one. Work
          together!
        </p>
      </div>
      <div className="wc-home-actions">
        <button
          className="wc-btn wc-btn-primary wc-btn-lg wc-btn-full"
          disabled={showUsernamePopup}
          onClick={() => setShowUsernamePopup(true)}
        >
          Create Room
        </button>
        <button
          className="wc-btn wc-btn-secondary wc-btn-lg wc-btn-full"
          disabled={showJoinRoomPopup}
          onClick={() => setJoinRoomPopup(true)}
        >
          Join Room
        </button>
      </div>
    </div>
  );
}
