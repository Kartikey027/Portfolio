import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  ArrowUp,
  Terminal,
  Menu,
  X,
  Pause,
  Play,
  Mail,
  FileText,
  Copy,
  Check,
  ChevronDown,
  Cloud,
  AudioLines,
  ShoppingBag,
} from "lucide-react";
import { siGithub, siLeetcode } from "simple-icons";
import Field from "./Field";
import { projects, github, linkedin, email, leetcode } from "./projects";

const sections = ["Home", "Projects", "Experience", "About", "Contact"];
const resume = "/Kartikey-Saxena.pdf";
const icons = [Cloud, AudioLines, ShoppingBag];
function Socials() {
  return (
    <div className="socials">
      <a href={github} aria-label="GitHub" title="GitHub">
        <svg viewBox="0 0 24 24">
          <path d={siGithub.path} />
        </svg>
      </a>
      <a href={linkedin} aria-label="LinkedIn" title="LinkedIn">
        <svg viewBox="0 0 24 24">
          <path d="M5.4 22H1V8h4.4zM3.2 6a2.55 2.55 0 1 1 0-5.1 2.55 2.55 0 0 1 0 5.1zM22.9 22h-4.4v-6.8c0-1.7 0-3.8-2.4-3.8s-2.8 1.8-2.8 3.7V22H9V8h4.1v1.9h.1a4.6 4.6 0 0 1 4.2-2.3c4.5 0 5.5 3 5.5 6.8z" />
        </svg>
      </a>
      <a href={leetcode} aria-label="LeetCode" title="LeetCode">
        <svg viewBox="0 0 24 24">
          <path d={siLeetcode.path} />
        </svg>
      </a>
      <a href={"mailto:" + email} aria-label="Email" title="Email">
        <Mail />
      </a>
    </div>
  );
}

function Console({ close }) {
  const [log, setLog] = useState([]),
    bottom = useRef(null);
  useEffect(() => {
    bottom.current.scrollIntoView();
  }, [log]);
  function run(cmd) {
    const target = sections.find((s) => s.toLowerCase() === cmd);
    if (target) {
      close();
      location.hash = cmd;
      return;
    }
    const answers = {
      help: "home · projects · experience · about · contact · whoami · stack · clear · exit",
      whoami: "Kartikey Saxena — Java Backend Developer",
      stack: "Java, Spring Boot, PostgreSQL, Redis, Docker, Python, React",
    };
    if (cmd === "exit") close();
    else if (cmd === "clear") setLog([]);
    else
      setLog([
        ...log,
        [
          cmd,
          Object.hasOwn(answers, cmd)
            ? answers[cmd]
            : "Unknown command. Try help.",
        ],
      ]);
  }
  return (
    <div className="console">
      <strong>kartikey@portfolio ~</strong>
      <p>Type help or choose a command.</p>
      <div>
        {["about", "projects", "experience", "contact", "stack", "help"].map(
          (c) => (
            <button key={c} onClick={() => run(c)}>
              {c}
            </button>
          ),
        )}
      </div>
      <div aria-live="polite">
        {log.map(([cmd, result], i) => (
          <p key={i}>
            $ {cmd}
            <br />
            {result}
          </p>
        ))}
      </div>
      <form
        ref={bottom}
        onSubmit={(e) => {
          e.preventDefault();
          run(e.target.elements.command.value.trim().toLowerCase());
          e.target.reset();
        }}
      >
        ${" "}
        <input
          autoFocus
          name="command"
          aria-label="Terminal command"
          autoComplete="off"
        />
      </form>
    </div>
  );
}

export default function App() {
  const [paused, setPaused] = useState(
    () => matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [menu, setMenu] = useState(false),
    [active, setActive] = useState("Home");
  const [all, setAll] = useState(false),
    [filter, setFilter] = useState("All");
  const [modal, setModal] = useState(
      () =>
        projects.find((p) => location.pathname === "/projects/" + p.slug) ||
        null,
    ),
    dialog = useRef(null);
  const [copied, setCopied] = useState(false);
  function close() {
    dialog.current.close();
  }
  useEffect(() => {
    const [, route] = location.pathname.split("/");
    if (route) {
      const hash = sections.some((s) => s.toLowerCase() === route)
        ? "#" + route
        : "#home";
      history.replaceState(null, "", "/" + hash);
    }
    document
      .querySelector(
        location.hash.match(
          /^#(home|projects|experience|about|contact)$/,
        )?.[0] || "#home",
      )
      .scrollIntoView({ behavior: "instant" });
    function key(e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setMenu(false);
        if (dialog.current.open) close();
        else setModal("terminal");
      }
      if (e.key === "Escape") setMenu(false);
    }
    function track() {
      const current = sections
        .filter(
          (s) =>
            document.getElementById(s.toLowerCase()).getBoundingClientRect()
              .top <
            innerHeight * 0.35,
        )
        .pop();
      setActive(
        scrollY + innerHeight >= document.documentElement.scrollHeight - 3
          ? "Contact"
          : current || "Home",
      );
    }
    track();
    addEventListener("scroll", track);
    addEventListener("keydown", key);
    return () => {
      removeEventListener("scroll", track);
      removeEventListener("keydown", key);
    };
  }, []);
  useEffect(() => {
    if (modal) {
      dialog.current.showModal();
      dialog.current.querySelector("input")?.focus();
    }
  }, [modal]);
  return (
    <>
      <header>
        <div className="wrap bar">
          <a
            href="#home"
            aria-label="Kartikey Saxena home"
            onClick={() => setMenu(false)}
          >
            <img width="60" src="/favicon.svg" alt="KS" />
          </a>
          <nav className={menu ? "open" : ""}>
            {sections.map((s) => (
              <a
                key={s}
                aria-current={active === s ? "location" : undefined}
                onClick={() => setMenu(false)}
                href={"#" + s.toLowerCase()}
              >
                {s}
              </a>
            ))}
          </nav>
          <button
            className="terminal"
            onClick={() => {
              setModal("terminal");
              setMenu(false);
            }}
          >
            <Terminal size={17} />
            Terminal{" "}
            <kbd>{navigator.platform.includes("Mac") ? "⌘" : "Ctrl"} K</kbd>
          </button>
          <button
            className="hamb"
            aria-label="Toggle navigation"
            aria-expanded={menu}
            onClick={() => setMenu(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <main>
        <section id="home">
          <div className="wrap hero">
            <div className="intro">
              <div className="status">
                <i />
                Open to collaboration
              </div>
              <h1>
                Kartikey
                <br />
                Saxena<span>.</span>
              </h1>
              <div className="role">
                <span>&gt;_</span> Java Backend Developer
              </div>
              <p>
                I build secure APIs and backend systems with Java and Spring
                Boot, and explore AI through hands-on projects.
              </p>
              <div className="actions">
                <a className="btn primary" href="#projects">
                  View projects <ArrowDown />
                </a>
                <a
                  className="btn"
                  href={resume}
                  target="_blank"
                  rel="noreferrer"
                >
                  <FileText /> Résumé <ArrowUpRight />
                </a>
              </div>
            </div>
            <div className="art">
              <Field paused={paused} />
            </div>
            <div className="base">
              <Socials />
              <a href="#projects" className="scroll">
                <ArrowDown size={16} />
                Scroll to explore
              </a>
              <button
                className="pause"
                onClick={() => setPaused(!paused)}
                aria-label={paused ? "Play animation" : "Pause animation"}
              >
                <span>Fig. 01 &nbsp; / &nbsp; Particle field</span>
                {paused ? <Play /> : <Pause />}
              </button>
            </div>
          </div>
        </section>
        <section id="projects">
          <div className="wrap">
            <small>01 / Projects</small>
            <h2>
              Selected work<span>.</span>
            </h2>
            <div className="grid">
              {projects.slice(0, 3).map((p, i) => {
                const Icon = icons[i];
                return (
                  <button
                    className="card"
                    key={p.slug}
                    onClick={() => setModal(p)}
                  >
                    <Icon size={32} />
                    <ArrowUpRight />
                    <h3>{p.name}</h3>
                    <p>{p.summary}</p>
                    <code>{p.stack}</code>
                  </button>
                );
              })}
            </div>
            <button
              className="btn more"
              aria-expanded={all}
              onClick={() => setAll(!all)}
            >
              {all ? "Hide project archive" : "Explore 8 more projects"}
              <ChevronDown />
            </button>
            {all && (
              <>
                <div className="filters">
                  {["All", "Backend", "AI / ML", "Applications"].map((f) => (
                    <button
                      key={f}
                      aria-pressed={f === filter}
                      onClick={() => setFilter(f)}
                    >
                      {f}
                    </button>
                  ))}
                </div>
                {projects
                  .slice(3)
                  .filter((p) => filter === "All" || filter === p.type)
                  .map((p) => (
                    <button
                      key={p.slug}
                      className="row"
                      onClick={() => setModal(p)}
                    >
                      <strong>{p.name}</strong>
                      <code>{p.stack}</code>
                      <ArrowUpRight />
                    </button>
                  ))}
              </>
            )}
          </div>
        </section>
        <section id="experience">
          <div className="wrap">
            <small>02 / Experience</small>
            <h2>
              Experience<span>.</span>
            </h2>
            <article>
              <code>May – Jul 2026</code>
              <div>
                <h3>Java Development Intern</h3>
                <strong>Balaji Private ITI · Pilibhit, India</strong>
                <p>
                  I worked with a senior developer on a fee management portal,
                  adding REST endpoints to an existing Spring Boot and
                  PostgreSQL backend. I verified requests and responses in
                  Postman and wrote JUnit tests for the features I worked on.
                </p>
              </div>
            </article>
            <article>
              <code>Leadership</code>
              <div>
                <h3>Technical Lead · Devgrowth Club</h3>
                <p>
                  I led technical activities and hackathons for 100+
                  participants at SMVDU. I also served as department convener
                  for Ekatva Tech Fest 2026.
                </p>
              </div>
            </article>
          </div>
        </section>
        <section id="about">
          <div className="wrap">
            <small>03 / About</small>
            <h2>
              About me<span>.</span>
            </h2>
            <article>
              <code>Education</code>
              <div>
                <h3>Computer Science & Engineering</h3>
                <strong>Shri Mata Vaishno Devi University · 2023–2027</strong>
                <p>
                  I’m a B.Tech student from Bareilly, India, with an 8.45/10
                  CGPA. I’m interested in what happens when a request fails
                  halfway through an upload, or when two organizations share a
                  database. Those questions led me to build CloudVault and a
                  multi-tenant backend.
                </p>
              </div>
            </article>
            <article>
              <code>Toolkit</code>
              <div>
                <p>
                  Java, Python, SQL, Spring Boot, Spring Security, Hibernate,
                  JPA, JUnit, PostgreSQL, MySQL, MongoDB, Docker, Git, OpenAPI,
                  PyTorch and retrieval-augmented generation.
                </p>
              </div>
            </article>
            <article>
              <code>Recognition · 2025</code>
              <div>
                <h3>Tech Expo winner · SMVDU</h3>
                <p>
                  Our AI Interview Bot won the Tech Expo. I also received the
                  Best CTO Award at IIT Jammu’s CXO Roundtable and a gold medal
                  in the Sarang inter-house chess tournament.
                </p>
              </div>
            </article>
          </div>
        </section>
        <section id="contact">
          <div className="wrap">
            <small>04 / Contact</small>
            <h2>
              Let’s talk<span>.</span>
            </h2>
            <div className="mail">
              <a href={"mailto:" + email}>{email}</a>
              <button
                aria-label={copied ? "Copied" : "Copy email"}
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(email);
                    setCopied(true);
                    setTimeout(() => setCopied(false), 1800);
                  } catch {
                    location.href = "mailto:" + email;
                  }
                }}
              >
                {copied ? <Check /> : <Copy />}
              </button>
            </div>
            <div className="links">
              {Object.entries({
                GitHub: github,
                LinkedIn: linkedin,
                LeetCode: leetcode,
                Résumé: resume,
              }).map(([label, url]) => (
                <a key={label} href={url}>
                  {label} <ArrowUpRight size={16} />
                </a>
              ))}
            </div>
            <footer>
              © Kartikey Saxena{" "}
              <a href="#home">
                Back to top <ArrowUp size={16} />
              </a>
            </footer>
          </div>
        </section>
      </main>
      <dialog
        ref={dialog}
        aria-label={modal?.name || "Interactive terminal"}
        onClose={() => setModal(null)}
        onClick={(e) => {
          if (e.target === dialog.current) close();
        }}
      >
        {modal && (
          <div className="inside">
            <button className="close" aria-label="Close" onClick={close}>
              <X />
            </button>
            {modal === "terminal" ? (
              <Console close={close} />
            ) : (
              <>
                <small>{modal.type}</small>
                <h3>{modal.name}</h3>
                <code>{modal.stack}</code>
                <p>{modal.detail}</p>
                {modal.url && (
                  <a className="btn primary" href={modal.url}>
                    View on GitHub <ArrowUpRight />
                  </a>
                )}
              </>
            )}
          </div>
        )}
      </dialog>
    </>
  );
}
