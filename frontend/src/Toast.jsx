import { useGameContext } from "./GameContext.jsx";

export default function Toast() {
  const { toast, toastKey } = useGameContext();
  return (
    <div className="wc-toast-slot">
      {toast && (
        <span
          key={toastKey}
          className={`wc-toast ${toast.ok ? "wc-toast-ok" : "wc-toast-bad"}`}
        >
          {toast.message}
        </span>
      )}
    </div>
  );
}