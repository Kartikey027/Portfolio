import { useRef, useEffect, useState } from "react";
import {
  Terminal as TerminalIcon,
  Maximize2,
  Minimize2,
  CornerDownLeft,
  ArrowUpRight,
  FastForward,
} from "lucide-react";
import { email, projects } from "./projects";

const pages = ["projects", "about", "experience", "contact"];
const routes = [
  "/",
  ...pages.map((p) => "/" + p),
  ...projects.map((p) => "/projects/" + p.slug),
];
import {
  profile,
  socials,
  profileLength,
  socialLength,
  profileStart,
  socialCommandStart,
  socialStart,
  end,
} from "./transcript";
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

function Typed({ text, count }) {
  if (count < 0) return null;
  if (count >= text.length) return text;
  return <span className="typing">{text.slice(0, count)}</span>;
}

function Profile({ count = profileLength }) {
  return (
    <dl>
      {profile.map(([label, value], i) => {
        const start = profile
          .slice(0, i)
          .reduce((n, [k, v]) => n + k.length + v.length, 0);
        if (count < start) return null;
        return (
          <div key={label}>
            <dt>
              <Typed text={label} count={count - start} />
            </dt>
            <dd>
              <Typed text={value} count={count - start - label.length} />
            </dd>
          </div>
        );
      })}
    </dl>
  );
}
function SocialLinks({ count = socialLength }) {
  return (
    <div className="handles">
      {socials.map(([label, href], i) => {
        const n =
          count -
          socials.slice(0, i).reduce((sum, [key]) => sum + key.length, 0);
        if (n < 0) return null;
        return (
          <a
            key={label}
            href={href}
            aria-label={label}
            target="_blank"
            rel="noreferrer"
          >
            <Typed text={label} count={n} />
            {n >= label.length && <ArrowUpRight size={13} />}
          </a>
        );
      })}
    </div>
  );
}
function Reply({ result, animate }) {
  const length =
    typeof result === "string"
      ? result.length
      : result.type === Profile
        ? profileLength
        : socialLength;
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!animate) return;
    const start = performance.now();
    const timer = setInterval(() => {
      const n = Math.floor((performance.now() - start) / 15);
      setCount(n);
      if (n >= length) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, [animate, length]);
  if (!animate || count >= length) return result;
  if (typeof result === "string") return <Typed text={result} count={count} />;
  return result.type === Profile ? (
    <Profile count={count} />
  ) : (
    <SocialLinks count={count} />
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
      return "ls · pwd · cd projects · cd .. · cd ~ · whoami · cat socials · email · clear · reset";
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
  const ready = step >= end;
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
    if (!log.length) return;
    const area = output.current;
    const follow = () => {
      area.scrollTop = area.scrollHeight;
    };
    const resize = new ResizeObserver(follow);
    resize.observe(area.lastElementChild);
    follow();
    return () => resize.disconnect();
  }, [log]);
  function run(raw) {
    const cmd = raw.trim().toLowerCase().replace(/\s+/g, " ");
    if (!cmd) return;
    setStep(end);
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
        <div className="title">
          <TerminalIcon size={16} aria-hidden="true" />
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
                  <button className="skip" onClick={() => setStep(end)}>
                    Skip <FastForward size={13} />
                  </button>
                )}
              </div>
              {step >= profileStart && <Profile count={step - profileStart} />}
              {step >= socialCommandStart && (
                <div className="command">
                  <Prompt path={path} />
                  <strong className={step < socialStart ? "typing" : ""}>
                    {"cat socials".slice(0, step - socialCommandStart)}
                  </strong>
                </div>
              )}
              {step >= socialStart && (
                <SocialLinks count={step - socialStart} />
              )}
            </>
          )}
          <div aria-live="polite">
            {log.map(([cmd, result], i) => (
              <div className="entry" key={i}>
                <div className="command">
                  <Prompt path={path} />
                  {cmd}
                </div>
                <Reply
                  result={result}
                  animate={!reduced && i === log.length - 1}
                />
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
            onFocus={() => setStep(end)}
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
