import { useState, useEffect } from "react";
import { useGameContext } from "./GameContext.jsx";

export default function WaitingRoom() {
  const {
    roomCode,
    setScreen,
    onMessageHandler,
    setPlayerId,
    setBackendUsername,
    backendUsername,
    playerNamesList,
    setPlayerNamesList,
    ws,
    setRoomCode,
    leaveRoom,
  } = useGameContext();

  const [countdown, setCountdown] = useState(null);

  useEffect(() => {
    onMessageHandler.current = (msg) => {
      if (msg.type === "game_start") setCountdown(3);
      if (msg.type === "player_joined") setPlayerNamesList(msg.usernames_list);
      if (msg.type === "player_list") {
        console.log("[WAITING] got player_list on", backendUsername, ":", msg.usernames);
        setPlayerNamesList(msg.usernames);
      }
      if (msg.type === "user_info") {
        setPlayerId(msg.id);
        setBackendUsername(msg.username);
      }
    };

    if (ws.current?.readyState === WebSocket.OPEN) {
      ws.current.send(JSON.stringify({ type: "request_players" }));
    }

    return () => {
      onMessageHandler.current = null;
    };
  }, [onMessageHandler]);

  useEffect(() => {
    if (countdown === null) return;
    if (countdown === 0) {
      setScreen("game");
      return;
    }
    const interval = setInterval(() => {
      setCountdown((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [countdown]);

  return (
    <div className="wc-screen wc-waiting">
      <div className="wc-room-head">
        <h1 className="wc-title wc-title-sm">Waiting Room</h1>
        {backendUsername && (
          <p className="wc-subtitle">
            You are <b>{backendUsername}</b>
          </p>
        )}
      </div>

      {/* room code card */}
      <div className="wc-card wc-code-card">
        <span className="wc-code">{roomCode}</span>
        <button
          className="wc-btn wc-btn-secondary wc-btn-sm"
          onClick={() => navigator.clipboard.writeText(roomCode)}
        >
          Copy Code
        </button>
      </div>

      {/* player slots */}
      <div className="wc-players">
        {playerNamesList.map((name, i) => (
          <div className="wc-player-row" key={i}>
            <div
              className={`wc-avatar ${name === backendUsername ? "wc-tone-coral" : "wc-tone-sea"}`}
              style={{ width: 40, height: 40, fontSize: 18 }}
            >
              {name[0].toUpperCase()}
            </div>
            <div className="wc-player-meta">
              <b>
                {name} {name === backendUsername ? "(You)" : ""}
              </b>
              <span>{i === 0 ? "Host" : "Joined"}</span>
            </div>
            <span
              className={`wc-pill-ready ${name === backendUsername ? "" : "wc-pill-sea"}`}
            >
              Ready
            </span>
          </div>
        ))}
        {playerNamesList.length < 2 && (
          <div className="wc-player-row">
            <div className="wc-avatar-ghost" />
            <div className="wc-player-meta wc-player-empty">
              <b>
                Waiting for player
                <span className="wc-dots" style={{ marginLeft: 6 }}>
                  <i />
                  <i />
                  <i />
                </span>
              </b>
            </div>
          </div>
        )}
      </div>

      {countdown != null && (
        <p className="wc-subtitle" style={{ textAlign: "center" }}>
          Game starting in <b>{countdown}</b>…
        </p>
      )}

      <div className="wc-waiting-actions">
        <button
          className="wc-btn wc-btn-ghost wc-btn-md"
          onClick={leaveRoom}
        >
          Leave
        </button>
      </div>
    </div>
  );
}