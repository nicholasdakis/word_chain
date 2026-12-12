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
  const [toast, setToast] = useState(null);
  const [toastKey, setToastKey] = useState(0);

  const showToast = (message, ok) => {
    setToast({ message, ok });
    setToastKey((k) => k + 1);
  };

  const leaveRoom = () => {
  if (ws.current) {
    ws.current.close();
    ws.current = null;
  }
  setRoomCode(null);
  setScreen("menu");
  };

useEffect(() => {
  if (!roomCode) return;
  
  ws.current = new WebSocket(
    `ws://localhost:8000/ws/${roomCode}?username=${localUsername}`,
  );

  ws.current.onmessage = (event) => {
    const msg = JSON.parse(event.data);
    if (msg.type === "player_joined") setPlayerNamesList(msg.usernames_list);
    if (msg.type === "player_list") setPlayerNamesList(msg.usernames);
    if (msg.type === "player_left") setPlayerNamesList(msg.usernames_list);
    if (onMessageHandler.current) onMessageHandler.current(msg);
  };

  return () => {
    if (ws.current) {
      ws.current.close();
      ws.current = null;
    }
  };
}, [roomCode, localUsername]);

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
        toast,
        toastKey,
        showToast,
        setToast,
        leaveRoom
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
