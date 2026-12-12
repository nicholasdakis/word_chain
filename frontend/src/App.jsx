import Menu from "./Menu.jsx";
import WaitingRoom from "./WaitingScreen.jsx";
import GameRoom from "./GameRoom.jsx";
import "./variables.css";
import "./layout.css";
import "./components.css";
import { useGameContext } from "./GameContext.jsx";
import Toast from "./Toast.jsx";

export default function App() {
  const { screen } = useGameContext();
  return (
    <div className="wc-app">
      {/* background layer */}
      <div className="wc-bg">
        <svg
          className="wc-waves"
          viewBox="0 0 1440 240"
          preserveAspectRatio="none"
        >
          <path
            d="M0,120 C240,60 480,180 720,130 C960,80 1200,170 1440,120 L1440,240 L0,240 Z"
            fill="#8FCBC0"
            opacity="0.5"
          />
          <path
            d="M0,160 C260,110 520,200 760,160 C1000,120 1220,190 1440,155 L1440,240 L0,240 Z"
            fill="#3E9C8C"
            opacity="0.5"
          />
        </svg>
      </div>
      {/* scrollable content stage */}
      <Toast />
      <div className="wc-stage">
        {screen === "menu" && <Menu />}
        {screen === "waiting" && <WaitingRoom />}
        {screen === "game" && <GameRoom />}
      </div>
    </div>
  );
}
