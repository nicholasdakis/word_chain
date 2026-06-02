import { useEffect, useState, useRef } from "react";

export function useCountdown(startTime, duration) {
  const [timeLeft, setTimeLeft] = useState(0);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (!startTime || !duration) return;

    // clear any previous timer
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    const update = () => {
      const now = Date.now() / 1000; // seconds
      const endTime = startTime + duration;

      const remaining = endTime - now;
      setTimeLeft(Math.max(0, Math.round(remaining)));
    };

    // run immediately so UI updates instantly
    update();

    intervalRef.current = setInterval(update, 100);

    return () => {
      clearInterval(intervalRef.current);
    };
  }, [startTime, duration]);

  return timeLeft;
}
