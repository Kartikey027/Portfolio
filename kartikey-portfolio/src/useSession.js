import { useState, useSyncExternalStore } from "react";
const preference = "(prefers-reduced-motion: reduce)";
function subscribe(callback) {
  const media = matchMedia(preference);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}
export function useSession() {
  const reduced = useSyncExternalStore(
    subscribe,
    () => matchMedia(preference).matches,
    () => true,
  );
  const [pause, setPaused] = useState(null);
  const [log, setLog] = useState(null);
  const [history, setHistory] = useState([]);
  return {
    paused: pause ?? reduced,
    setPaused,
    log,
    setLog,
    history,
    setHistory,
  };
}
