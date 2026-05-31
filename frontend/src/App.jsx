import { useState, useRef, useEffect } from "react";
import Menu from "./Menu.jsx";
import WaitingRoom from "./WaitingScreen.jsx";
import GameRoom from "./GameRoom.jsx";
import "./App.css";
import { useGameContext } from "./GameContext.jsx";

export default function App() {
  const { screen } = useGameContext();
  return (
    <div>
      {screen === "menu" && <Menu />}
      {screen === "waiting" && <WaitingRoom />}
      {screen === "game" && <GameRoom />}
    </div>
  );
}
