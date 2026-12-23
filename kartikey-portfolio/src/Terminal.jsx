import { useRef, useEffect, useState } from "react";
import {
  Maximize2,
  Minimize2,
  CornerDownLeft,
  ArrowUpRight,
  FastForward,
} from "lucide-react";
import { email, github, linkedin, leetcode, projects } from "./projects";

const pages = ["projects", "about", "experience", "contact"];
const routes = [
  "/",
  ...pages.map((p) => "/" + p),
  ...projects.map((p) => "/projects/" + p.slug),
];
const socials = [
  ["GitHub", github],
  ["LinkedIn", linkedin],
  ["LeetCode", leetcode],
  ["Email", "mailto:" + email],
];
const profile = [
  ["Name", "Kartikey Saxena"],
  ["Role", "Java Backend Developer"],
  ["Location", "Bareilly, India"],
  ["Education", "B.Tech CSE · SMVDU ’27"],
  ["Stack", "Java · Spring Boot · PostgreSQL"],
];

function resolve(path, arg = "") {
  if (["", "~", "home", "/home"].includes(arg)) return "/";
  const target = arg.replace(/^~\//, "/");
  const parts = target.startsWith("/") ? [] : path.split("/").filter(Boolean);
  for (const segment of target.split("/")) {
    if (!segment || segment === ".") continue;
    if (segment === "..") parts.pop();
    else parts.push(segment);
  }
  const result = "/" + parts.join("/");
  if (routes.includes(result)) return result;
  if (pages.includes(arg)) return "/" + arg;
}

function Profile() {
  return (
    <dl>
      {profile.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
function SocialLinks() {
  return (
    <div className="handles">
      {socials.map(([label, href]) => (
        <a key={label} href={href} target="_blank" rel="noreferrer">
          {label}
          <ArrowUpRight size={13} />
        </a>
      ))}
    </div>
  );
}
function Prompt({ path }) {
  return (
    <>
      <span>➜</span>
      <b title={path}>{path === "/" ? "~" : "~" + path}</b>
    </>
  );
}
function answer(cmd, path) {
  switch (cmd) {
    case "help":
      return "ls · pwd · cd projects · cd .. · cd ~ · whoami · cat socials · stack · email · clear · reset";
    case "pwd":
      return path;
    case "ls":
    case "ls -la":
      return (
        path === "/"
          ? pages
          : path === "/projects"
            ? ["..", ...projects.map((p) => p.slug)]
            : [".."]
      )
        .map((d) => d + "/")
        .join("  ");
    case "whoami":
      return <Profile />;
    case "socials":
    case "cat socials":
      return <SocialLinks />;
    case "email":
      return email;
    case "stack":
      return "Java / Spring Boot / PostgreSQL / Redis / Python / React";
    default:
      return "Command not found. Type help for commands.";
  }
}

export default function Terminal({ expanded, onToggle, session }) {
  const {
    path,
    reduced,
    step,
    setStep,
    log,
    setLog,
    history,
    setHistory,
    cleared,
    setCleared,
  } = session;
  const input = useRef(null),
    output = useRef(null),
    cursor = useRef(history.length),
    timer = useRef(null);
  const [pending, setPending] = useState(false);
  const ready = step >= 40;
  const quick =
    path === "/"
      ? pages.map((p) => "cd " + p)
      : [
          "cd ..",
          "cd ~",
          path === "/projects" ? "cd cloudvault" : "cd /projects",
          "ls",
        ];
  useEffect(() => () => clearInterval(timer.current), []);
  useEffect(() => {
    if (log.length) output.current.scrollTop = output.current.scrollHeight;
  }, [log]);
  function run(raw) {
    const cmd = raw.trim().toLowerCase().replace(/\s+/g, " ");
    if (!cmd) return;
    setStep(40);
    setHistory([...history, cmd]);
    cursor.current = history.length + 1;
    const [verb, arg, ...extra] = cmd.split(" ");
    let result;
    if (verb === "cd" || pages.includes(cmd) || cmd === "home") {
      const dest = extra.length
        ? undefined
        : resolve(path, verb === "cd" ? arg : cmd);
      if (dest && dest !== path) {
        location.assign(dest);
        return;
      }
      result = dest ? "Already in " + path : "cd: no such directory. Try ls.";
    } else result = answer(cmd, path);
    if (cmd === "reset" || cmd === "clear") {
      setLog([]);
      setCleared(cmd === "clear");
      if (cmd === "reset") setStep(0);
    } else setLog([...log, [cmd, result]]);
    input.current.value = "";
    input.current.focus();
  }
  function typeCommand(cmd) {
    if (pending) return;
    if (reduced) {
      run(cmd);
      return;
    }
    setPending(true);
    let i = 0;
    timer.current = setInterval(() => {
      input.current.value = cmd.slice(0, ++i);
      if (i > cmd.length) {
        clearInterval(timer.current);
        setPending(false);
        run(cmd);
      }
    }, 40);
  }
  return (
    <div className="shell">
      <div className="chrome">
        <div className="lights">
          <i />
          <i />
          <i />
        </div>
        <div className="title">
          kartikey@portfolio: {path === "/" ? "~" : "~" + path}
        </div>
        <button
          aria-label={expanded ? "Close terminal" : "Expand terminal"}
          onClick={onToggle}
        >
          {expanded ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
        </button>
      </div>
      <div className="screen">
        <div className="output" ref={output}>
          {!cleared && (
            <>
              <div className="command">
                <Prompt path={path} />
                <strong className={step <= 6 ? "typing" : ""}>
                  {"whoami".slice(0, step)}
                </strong>
                {!ready && (
                  <button className="skip" onClick={() => setStep(40)}>
                    Skip <FastForward size={13} />
                  </button>
                )}
              </div>
              {step > 6 && <Profile />}
              {step >= 22 && (
                <div className="command">
                  <Prompt path={path} />
                  <strong className={step <= 33 ? "typing" : ""}>
                    {"cat socials".slice(0, step - 22)}
                  </strong>
                </div>
              )}
              {step > 33 && <SocialLinks />}
            </>
          )}
          <div aria-live="polite">
            {log.map(([cmd, result], i) => (
              <div className="entry" key={i}>
                <div className="command">
                  <Prompt path={path} />
                  {cmd}
                </div>
                {result}
              </div>
            ))}
          </div>
        </div>
        <form
          className={ready ? "" : "waiting"}
          onSubmit={(e) => {
            e.preventDefault();
            if (!pending) run(input.current.value);
          }}
        >
          <Prompt path={path} />
          <input
            ref={input}
            onFocus={() => setStep(40)}
            readOnly={pending}
            aria-label="Terminal command"
            placeholder="Type a command or try help"
            autoComplete="off"
            autoCapitalize="none"
            spellCheck={false}
            onKeyDown={(e) => {
              if (!pending && ["ArrowUp", "ArrowDown"].includes(e.key)) {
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
      <div className={"quick " + (ready ? "" : "waiting")}>
        <small>Next commands</small>
        {[...quick, "help"].map((cmd) => (
          <button key={cmd} disabled={pending} onClick={() => typeCommand(cmd)}>
            {cmd}
          </button>
        ))}
      </div>
    </div>
  );
}
