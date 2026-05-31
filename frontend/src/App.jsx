import { useState, useRef, useEffect } from "react";
import Menu from "./Menu.jsx";
import WaitingRoom from "./WaitingScreen.jsx";
import GameRoom from "./GameRoom.jsx";
import "./App.css";

export default function App() {
  const [screen, setScreen] = useState("menu");
  const [roomCode, setRoomCode] = useState(null);
  const [playerId, setPlayerId] = useState(null);
  const [backendUsername, setBackendUsername] = useState(null);
  const [localUsername, setLocalUsername] = useState("");
  const ws = useRef(null);
  const onMessageHandler = useRef(null);

  useEffect(() => {
    if (screen === "waiting" && roomCode) {
      ws.current = new WebSocket(
        `ws://localhost:8000/ws/${roomCode}?username=${localUsername}`,
      );
      ws.current.onmessage = (event) => {
        if (onMessageHandler.current)
          onMessageHandler.current(JSON.parse(event.data));
      };
    }
    return () => {
      if (screen === "menu" && ws.current) {
        ws.current.close();
        ws.current = null;
      }
    };
  }, [screen, roomCode]);

  return (
    <div>
      {screen === "menu" && (
        <Menu
          setScreen={setScreen}
          setRoomCode={setRoomCode}
          setLocalUsername={setLocalUsername}
        />
      )}
      {screen === "waiting" && (
        <WaitingRoom
          setScreen={setScreen}
          roomCode={roomCode}
          onMessageHandler={onMessageHandler}
          setPlayerId={setPlayerId}
          setBackendUsername={setBackendUsername}
          displayName={backendUsername || localUsername}
          playerId={playerId}
        />
      )}
      {screen === "game" && (
        <GameRoom
          setScreen={setScreen}
          roomCode={roomCode}
          ws={ws}
          onMessageHandler={onMessageHandler}
          playerId={playerId}
          displayName={backendUsername || localUsername}
        />
      )}
    </div>
  );
}
