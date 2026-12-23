import { useRef, useEffect } from "react";
import {
  Pause,
  Play,
  Maximize2,
  Minimize2,
  CornerDownLeft,
} from "lucide-react";
import { Sculpture } from "./Field";
import { email } from "./projects";

const pages = ["projects", "experience", "contact", "about"];
const replies = {
  help: "projects · about · experience · contact · whoami · stack · email · clear · reset",
  whoami: "Kartikey Saxena — Java Backend Developer, SMVDU",
  stack: "Java / Spring Boot / PostgreSQL / Redis / Python / React",
  email,
};

export default function Terminal({ expanded, onToggle, session }) {
  const { paused, setPaused, log, setLog, history, setHistory } = session;
  const input = useRef(null),
    output = useRef(null),
    cursor = useRef(history.length);
  useEffect(() => {
    if (log) output.current.scrollTop = output.current.scrollHeight;
  }, [log]);
  function run(raw) {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    if (pages.includes(cmd)) {
      location.assign("/" + cmd);
      return;
    }
    setHistory([...history, cmd]);
    cursor.current = history.length + 1;
    if (cmd === "reset") setLog(null);
    else if (cmd === "clear") setLog([]);
    else
      setLog([
        ...(log || []),
        [
          cmd,
          Object.hasOwn(replies, cmd)
            ? replies[cmd]
            : "Unknown command. Type help for commands.",
        ],
      ]);
    input.current.value = "";
    input.current.focus();
  }
  return (
    <div className="shell">
      <div className="chrome">
        <div className="lights">
          <i />
          <i />
          <i />
        </div>
        kartikey@portfolio: ~
        <button
          aria-label={expanded ? "Close terminal" : "Expand terminal"}
          onClick={onToggle}
        >
          {expanded ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
        </button>
      </div>
      <div className="screen">
        <div className="command">
          <span>➜</span> <b>~</b> {log === null ? "./render --ascii" : "shell"}{" "}
          {log === null && (
            <button
              aria-label={paused ? "Play animation" : "Pause animation"}
              onClick={() => setPaused(!paused)}
            >
              {paused ? <Play size={14} /> : <Pause size={14} />}
            </button>
          )}
        </div>
        <div className="output" ref={output} aria-live="polite">
          {log === null ? (
            <Sculpture paused={paused} />
          ) : (
            log.map(([cmd, answer], i) => (
              <div key={i}>
                <span>$ {cmd}</span>
                <br />
                {answer}
              </div>
            ))
          )}
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            run(input.current.value);
          }}
        >
          <span>➜</span>
          <b>~</b>
          <input
            ref={input}
            aria-label="Terminal command"
            placeholder="Type a command or try help"
            autoComplete="off"
            onKeyDown={(e) => {
              if (["ArrowUp", "ArrowDown"].includes(e.key)) {
                e.preventDefault();
                cursor.current = Math.max(
                  0,
                  Math.min(
                    history.length,
                    cursor.current + (e.key === "ArrowUp" ? -1 : 1),
                  ),
                );
                e.target.value = history[cursor.current] || "";
              }
            }}
          />
          <button aria-label="Run command">
            <CornerDownLeft size={16} />
          </button>
        </form>
      </div>
      <div className="quick">
        {["projects", "about", "stack", log === null ? "help" : "reset"].map(
          (cmd) => (
            <button key={cmd} onClick={() => run(cmd)}>
              {cmd}
            </button>
          ),
        )}
      </div>
    </div>
  );
}
