import { useEffect, useState } from "react";
import { nowIST } from "../lib/time.js";

let timeOffset = 0;

export function shiftNow(offset) {
  timeOffset += offset;
}

export function resetNow() {
  timeOffset = 0;
}

export function useNow() {
  const [now, setNow] = useState(() => nowIST() + timeOffset);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setNow(nowIST() + timeOffset);
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  return now;
}
