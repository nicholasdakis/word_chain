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
    playerCount,
    setPlayerCount,
  } = useGameContext();

  const [countdown, setCountdown] = useState(null);

  useEffect(() => {
    onMessageHandler.current = (msg) => {
      if (msg.type === "game_start") setCountdown(3);
      if (msg.type === "player_joined") setPlayerCount(msg.count);
      if (msg.type === "user_info") {
        setPlayerId(msg.id);
        setBackendUsername(msg.username);
      }
    };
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
    <div className="screen">
      <h1 className="title-text">Waiting Room</h1>
      <div>
        <h2>Room code: {roomCode}</h2>
        <button onClick={() => navigator.clipboard.writeText(roomCode)}>
          Copy Code
        </button>
      </div>
      {backendUsername != null && <h2>You are {backendUsername}</h2>}
      <h2>Player count: {playerCount}</h2>
      {countdown != null && <h2>Game starting in: {countdown} seconds</h2>}
      <button onClick={() => setScreen("menu")}>Back</button>
    </div>
  );
}
