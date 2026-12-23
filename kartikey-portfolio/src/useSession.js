import { useEffect, useState, useSyncExternalStore } from "react";
const preference = "(prefers-reduced-motion: reduce)";
function subscribe(callback) {
  const media = matchMedia(preference);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

export function useSession(path) {
  const reduced = useSyncExternalStore(
    subscribe,
    () => matchMedia(preference).matches,
    () => false,
  );
  const [step, setStep] = useState(path === "/" ? 0 : 40);
  const [visible, setVisible] = useState(path !== "/");
  useEffect(() => {
    const station = document.querySelector(".station");
    if (!station) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.4) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(station);
    return () => observer.disconnect();
  }, []);
  const [log, setLog] = useState([]);
  const [history, setHistory] = useState([]);
  const [cleared, setCleared] = useState(false);
  useEffect(() => {
    if (!visible || step >= 40 || reduced) return;
    const timer = setTimeout(
      () => setStep((n) => n + 1),
      [0, 6, 22, 32].includes(step) ? 240 : 55,
    );
    return () => clearTimeout(timer);
  }, [step, reduced, visible]);
  return {
    path,
    reduced,
    step: reduced ? 40 : step,
    setStep,
    log,
    setLog,
    history,
    setHistory,
    cleared,
    setCleared,
  };
}
