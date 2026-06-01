import { createContext, useContext, useState, useEffect, useRef } from "react";

// create the channel
const GameContext = createContext(null);

// broadcast the state to the whole app
export function GameProvider({ children }) {
  const ws = useRef(null);
  const onMessageHandler = useRef(null);
  const [screen, setScreen] = useState("menu");
  const [roomCode, setRoomCode] = useState(null);
  const [playerId, setPlayerId] = useState(null);
  const [backendUsername, setBackendUsername] = useState(null);
  const [localUsername, setLocalUsername] = useState("");
  const [playerNamesList, setPlayerNamesList] = useState([]);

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
    <GameContext.Provider
      value={{
        ws,
        onMessageHandler,
        screen,
        setScreen,
        roomCode,
        setRoomCode,
        playerId,
        setPlayerId,
        backendUsername,
        setBackendUsername,
        localUsername,
        setLocalUsername,
        playerNamesList,
        setPlayerNamesList,
      }}
    >
      {children}
    </GameContext.Provider>
  );
}

// used by components to tune in
export function useGameContext() {
  return useContext(GameContext);
}
