import { useEffect } from "react";
import { useGameContext } from "./GameContext.jsx";

export default function Toast() {
  const { toast, toastKey, setToast } = useGameContext();

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 2500);
    return () => clearTimeout(timer);
  }, [toastKey, toast, setToast]);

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