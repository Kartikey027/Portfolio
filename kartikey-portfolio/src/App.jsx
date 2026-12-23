import { end } from "./transcript";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Terminal,
  Menu,
  X,
  Mail,
  FileText,
  Copy,
  Check,
} from "lucide-react";
import { siGithub, siLeetcode } from "simple-icons";
import { Landscape, Glyph } from "./Field";
import { projects, github, linkedin, email, leetcode } from "./projects";

const sections = ["Home", "Projects", "Experience", "About", "Contact"];
const resume = "/Kartikey-Saxena.pdf";
import Shell from "./Terminal";
import { useSession } from "./useSession";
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

function route(page) {
  return page === "Home" ? "/" : "/" + page.toLowerCase();
}
function Work({ project }) {
  const [filter, setFilter] = useState("All");
  if (project) {
    const i = projects.indexOf(project),
      next = projects[(i + 1) % projects.length];
    return (
      <section className="detail">
        <div className="wrap">
          <a href="/projects" className="back">
            ← All projects
          </a>
          <div className="feature" data-type={project.type}>
            <Glyph index={i} />
            <div>
              <small>
                PRJ_{String(i + 1).padStart(2, "0")} / {project.type}
              </small>
              <h1>
                {project.name}
                <span>.</span>
              </h1>
              <p>{project.summary}</p>
            </div>
          </div>
          <article>
            <code>Implementation</code>
            <div>
              <p>{project.detail}</p>
              <code>{project.stack}</code>
            </div>
          </article>
          <div className="actions">
            {project.url && (
              <a className="btn primary" href={project.url}>
                View on GitHub <ArrowUpRight />
              </a>
            )}
            <a className="btn" href={"/projects/" + next.slug}>
              Next project <ArrowRight />
            </a>
          </div>
        </div>
      </section>
    );
  }
  return (
    <section id="projects">
      <div className="wrap">
        <small>01 / Projects</small>
        <h1>
          Selected work<span>.</span>
        </h1>
        <div className="filters">
          {["All", "Backend", "AI / ML", "Applications"].map((f) => (
            <button
              key={f}
              aria-pressed={f === filter}
              onClick={() => setFilter(f)}
            >
              {f}{" "}
              <span>
                {projects.filter((p) => f === "All" || p.type === f).length}
              </span>
            </button>
          ))}
        </div>
        <div className="grid">
          {projects.map(
            (p, i) =>
              (filter === "All" || filter === p.type) && (
                <a
                  className="card"
                  key={p.slug}
                  data-type={p.type}
                  href={"/projects/" + p.slug}
                >
                  <div className="cover">
                    <small>PRJ_{String(i + 1).padStart(2, "0")}</small>
                    <Glyph index={i} />
                    <ArrowUpRight />
                  </div>
                  <h3>{p.name}</h3>
                  <p>{p.summary}</p>
                  <code>{p.stack}</code>
                </a>
              ),
          )}
        </div>
      </div>
    </section>
  );
}

export default function App({ path }) {
  const project = projects.find((p) => path === "/projects/" + p.slug);
  const active = project ? "Projects" : sections.find((s) => route(s) === path);
  const next = sections[(sections.indexOf(active) + 1) % sections.length];
  const [menu, setMenu] = useState(false),
    [copied, setCopied] = useState(false);
  const session = useSession(path);
  const dialog = useRef(null),
    [expanded, setExpanded] = useState(false);
  const { setStep } = session;
  const toggle = useCallback(() => {
    if (dialog.current.open) dialog.current.close();
    else {
      setStep(end);
      setExpanded(true);
      dialog.current.showModal();
    }
  }, [setStep]);
  useEffect(() => {
    if (
      active === "Home" &&
      sections.some(
        (s) => location.hash === "#" + s.toLowerCase() && s !== "Home",
      )
    )
      location.replace("/" + location.hash.slice(1));
    function key(e) {
      if (e.key === "Escape") setMenu(false);
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setMenu(false);
        toggle();
      }
    }
    addEventListener("keydown", key);
    return () => removeEventListener("keydown", key);
  }, [active, toggle]);
  useEffect(() => {
    if (expanded) dialog.current.querySelector("input")?.focus();
  }, [expanded]);
  return (
    <>
      <header>
        <div className="wrap bar">
          <a
            href="/"
            aria-label="Kartikey Saxena home"
            onClick={() => setMenu(false)}
          >
            <img width="60" src="/favicon.svg" alt="KS" />
          </a>
          <nav className={menu ? "open" : ""}>
            {sections.map((s) => (
              <a
                key={s}
                aria-current={active === s ? "page" : undefined}
                onClick={() => setMenu(false)}
                href={route(s)}
              >
                {s}
              </a>
            ))}
          </nav>
          <button
            className="terminal"
            onClick={() => {
              toggle();
              setMenu(false);
            }}
          >
            <Terminal size={17} />
            Terminal <kbd>Ctrl K</kbd>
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
        {active === "Home" && (
          <section id="home">
            <Landscape />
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
                  <a className="btn primary" href="/projects">
                    Explore projects <ArrowRight />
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

                <Socials />
              </div>
              <div className="station">
                {!expanded && <Shell session={session} onToggle={toggle} />}
              </div>
            </div>
          </section>
        )}
        {active === "Projects" && <Work project={project} />}
        {active === "Experience" && (
          <section id="experience">
            <div className="wrap">
              <small>02 / Experience</small>
              <h1>
                Experience<span>.</span>
              </h1>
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
        )}
        {active === "About" && (
          <section id="about">
            <div className="wrap">
              <small>03 / About</small>
              <h1>
                About me<span>.</span>
              </h1>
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
                <div className="tools">
                  {[
                    "Java",
                    "Python",
                    "SQL",
                    "Spring Boot",
                    "Spring Security",
                    "Hibernate",
                    "JPA",
                    "JUnit",
                    "PostgreSQL",
                    "MySQL",
                    "MongoDB",
                    "Docker",
                    "Git",
                    "OpenAPI",
                    "PyTorch",
                    "RAG",
                  ].map((t) => (
                    <code key={t}>{t}</code>
                  ))}
                </div>
              </article>
              <article>
                <code>Recognition · 2025</code>
                <div>
                  <h3>Tech Expo winner · SMVDU</h3>
                  <p>
                    Our AI Interview Bot won the Tech Expo. I also received the
                    Best CTO Award at IIT Jammu’s CXO Roundtable and a gold
                    medal in the Sarang inter-house chess tournament.
                  </p>
                </div>
              </article>
            </div>
          </section>
        )}
        {active === "Contact" && (
          <section id="contact">
            <Landscape />
            <div className="wrap">
              <small>04 / Contact</small>
              <h1>
                Let’s talk<span>.</span>
              </h1>
              <p>
                Have a backend role, project idea or question about my work? Get
                in touch.
              </p>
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
            </div>
          </section>
        )}

        {!active && (
          <section>
            <div className="wrap">
              <small>404</small>
              <h1>Page not found</h1>
              <a href="/">Return home →</a>
            </div>
          </section>
        )}
      </main>
      {active !== "Home" && (
        <footer className="wrap">
          © Kartikey Saxena{" "}
          <a href={route(next)}>
            {next} <ArrowRight size={16} />
          </a>
        </footer>
      )}
      <dialog
        ref={dialog}
        aria-label="Terminal"
        onClose={() => setExpanded(false)}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        {expanded && <Shell session={session} expanded onToggle={toggle} />}
      </dialog>
    </>
  );
}
