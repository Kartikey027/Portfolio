import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FastForward, RotateCcw } from 'lucide-react';
import { PROFILE } from '../../data/profile';

const QUICK_COMMANDS = ['help', 'about', 'projects', 'experience', 'contact', 'clear'];

const ROUTE_COMMANDS = {
  about: '/about',
  projects: '/projects',
  experience: '/experience',
  contact: '/contact',
};

function getPrefersReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export default function InteractiveTerminal() {
  const navigate = useNavigate();
  const inputRef = useRef(null);
  const bodyRef = useRef(null);

  const session = PROFILE.initialTerminalSession;

  const [skipped, setSkipped] = useState(getPrefersReducedMotion);
  const [stepIndex, setStepIndex] = useState(() =>
    getPrefersReducedMotion() ? session.length : 0,
  );
  const [typedChars, setTypedChars] = useState(0);
  const [showOutput, setShowOutput] = useState(false);

  const [userEntries, setUserEntries] = useState([]);
  const [clearedInitial, setClearedInitial] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [history, setHistory] = useState([]);
  const [historyCursor, setHistoryCursor] = useState(-1);
  const [isInputFocused, setIsInputFocused] = useState(false);

  const isTypingComplete = skipped || stepIndex >= session.length;

  useEffect(() => {
    if (isTypingComplete) return undefined;

    const currentEntry = session[stepIndex];
    if (!currentEntry) return undefined;

    if (typedChars < currentEntry.command.length) {
      const timer = setTimeout(() => {
        setTypedChars((prev) => prev + 1);
      }, 28);
      return () => clearTimeout(timer);
    }

    if (!showOutput) {
      const timer = setTimeout(() => {
        setShowOutput(true);
      }, 140);
      return () => clearTimeout(timer);
    }

    const timer = setTimeout(() => {
      setStepIndex((prev) => prev + 1);
      setTypedChars(0);
      setShowOutput(false);
    }, 200);

    return () => clearTimeout(timer);
  }, [isTypingComplete, session, showOutput, stepIndex, typedChars]);

  useEffect(() => {
    if (!bodyRef.current) return;
    bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
  }, [stepIndex, showOutput, userEntries, isTypingComplete]);

  const handleSkip = () => {
    setSkipped(true);
    setStepIndex(session.length);
    setShowOutput(false);
    setTimeout(() => inputRef.current?.focus(), 0);
  };

  const handleReplay = () => {
    setClearedInitial(false);
    setUserEntries([]);
    setSkipped(false);
    setStepIndex(0);
    setTypedChars(0);
    setShowOutput(false);
  };

  const executeCommand = (rawCommand) => {
    const trimmed = rawCommand.trim();
    if (!trimmed) return;

    const normalized = trimmed.toLowerCase();
    setHistory((prev) => [trimmed, ...prev]);
    setHistoryCursor(-1);
    setInputValue('');

    if (normalized === 'clear') {
      setClearedInitial(true);
      setUserEntries([]);
      return;
    }

    if (normalized === 'help') {
      setUserEntries((prev) => [
        ...prev,
        {
          id: `${Date.now()}-${prev.length}`,
          command: trimmed,
          output: [
            'about | projects | experience | contact | clear',
            'info: whoami | role | stack --primary | currently',
          ],
          tone: 'info',
        },
      ]);
      return;
    }

    if (ROUTE_COMMANDS[normalized]) {
      const targetPath = ROUTE_COMMANDS[normalized];
      setUserEntries((prev) => [
        ...prev,
        {
          id: `${Date.now()}-${prev.length}`,
          command: trimmed,
          output: [`Navigating to ${targetPath}...`],
          tone: 'accent',
        },
      ]);
      setTimeout(() => navigate(targetPath), 160);
      return;
    }

    const matchedInitial = session.find(
      (entry) => entry.command.toLowerCase() === normalized,
    );
    if (matchedInitial) {
      setUserEntries((prev) => [
        ...prev,
        {
          id: `${Date.now()}-${prev.length}`,
          command: trimmed,
          output: matchedInitial.output,
          tone: 'default',
        },
      ]);
      return;
    }

    setUserEntries((prev) => [
      ...prev,
      {
        id: `${Date.now()}-${prev.length}`,
        command: trimmed,
        output: [
          `command not found: ${trimmed}. Type "help" for available commands.`,
        ],
        tone: 'error',
      },
    ]);
  };

  const handleFormSubmit = (event) => {
    event.preventDefault();
    executeCommand(inputValue);
  };

  const handleInputKeyDown = (event) => {
    if (event.key === 'ArrowUp') {
      if (history.length === 0) return;
      event.preventDefault();
      const nextIndex = Math.min(historyCursor + 1, history.length - 1);
      setHistoryCursor(nextIndex);
      setInputValue(history[nextIndex]);
    } else if (event.key === 'ArrowDown') {
      if (historyCursor <= 0) {
        setHistoryCursor(-1);
        setInputValue('');
        return;
      }
      event.preventDefault();
      const nextIndex = historyCursor - 1;
      setHistoryCursor(nextIndex);
      setInputValue(history[nextIndex]);
    }
  };

  const handleBodyClick = () => {
    if (!isTypingComplete) return;
    const selection = window.getSelection();
    if (selection && selection.toString().length > 0) return;
    inputRef.current?.focus();
  };

  const visibleInitialEntries = clearedInitial
    ? []
    : isTypingComplete
      ? session
      : session.slice(0, stepIndex);

  const activeTypingEntry =
    !clearedInitial && !isTypingComplete ? session[stepIndex] : null;

  return (
    <div className="overflow-hidden rounded-xl border border-[rgba(0,230,118,0.22)] bg-[#0b100e] shadow-[0_0_40px_-14px_rgba(0,230,118,0.16)]">
      {/* Terminal Header */}
      <div className="flex items-center justify-between gap-3 border-b border-[rgba(0,230,118,0.14)] bg-[#0f1613] px-4 py-3">
        <div className="flex items-center gap-2" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[#36423b]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#4b5c52]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#00e676]/75" />
        </div>

        <span className="font-mono text-xs tracking-[0.04em] text-[#84948a]">
          {PROFILE.terminalTitle}
        </span>

        <div className="flex items-center">
          {!isTypingComplete ? (
            <button
              type="button"
              onClick={handleSkip}
              className="inline-flex items-center gap-1.5 rounded border border-[rgba(0,230,118,0.22)] bg-[rgba(0,230,118,0.06)] px-2.5 py-1 font-mono text-[11px] text-[#00e676] transition-colors hover:border-[rgba(0,230,118,0.45)] hover:bg-[rgba(0,230,118,0.12)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00e676]"
            >
              <FastForward className="h-3 w-3" aria-hidden="true" />
              <span>Skip</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handleReplay}
              title="Replay session"
              className="inline-flex items-center gap-1.5 rounded border border-[rgba(0,230,118,0.14)] bg-transparent px-2 py-1 font-mono text-[11px] text-[#84948a] transition-colors hover:border-[rgba(0,230,118,0.3)] hover:text-[#e8f0eb] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00e676]"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              <span className="hidden sm:inline">Replay</span>
            </button>
          )}
        </div>
      </div>

      {/* Terminal Body */}
      <div
        ref={bodyRef}
        onClick={handleBodyClick}
        className="max-h-[420px] min-h-[320px] cursor-text overflow-y-auto px-4 py-5 font-mono text-xs leading-relaxed sm:px-6 sm:py-6 sm:text-[13px]"
      >
        <div className="space-y-4">
          {visibleInitialEntries.map((entry) => (
            <div key={entry.id} className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="select-none font-semibold text-[#00e676]">$</span>
                <span className="text-[#e8f0eb]">{entry.command}</span>
              </div>
              <div className="space-y-0.5 pl-4 text-[#80cbc4]">
                {entry.output.map((line, idx) => (
                  <p key={idx} className="break-words">
                    {line}
                  </p>
                ))}
              </div>
            </div>
          ))}

          {activeTypingEntry && (
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="select-none font-semibold text-[#00e676]">$</span>
                <span className="text-[#e8f0eb]">
                  {activeTypingEntry.command.slice(0, typedChars)}
                  {!showOutput && (
                    <span
                      className="terminal-cursor ml-0.5 inline-block h-4 w-2 translate-y-[2px] bg-[#00e676]"
                      aria-hidden="true"
                    />
                  )}
                </span>
              </div>
              {showOutput && (
                <div className="space-y-0.5 pl-4 text-[#80cbc4]">
                  {activeTypingEntry.output.map((line, idx) => (
                    <p key={idx} className="break-words">
                      {line}
                    </p>
                  ))}
                </div>
              )}
            </div>
          )}

          {userEntries.map((entry) => (
            <div key={entry.id} className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="select-none font-semibold text-[#00e676]">$</span>
                <span className="text-[#e8f0eb]">{entry.command}</span>
              </div>
              <div
                className={`space-y-0.5 pl-4 ${
                  entry.tone === 'error'
                    ? 'text-[#f2a399]'
                    : entry.tone === 'accent'
                      ? 'text-[#00e676]'
                      : 'text-[#80cbc4]'
                }`}
              >
                {entry.output.map((line, idx) => (
                  <p key={idx} className="break-words">
                    {line}
                  </p>
                ))}
              </div>
            </div>
          ))}

          {/* Interactive Prompt */}
          {isTypingComplete && (
            <form onSubmit={handleFormSubmit} className="flex items-center gap-2 pt-1">
              <label htmlFor="terminal-command-input" className="sr-only">
                Terminal command input
              </label>
              <span className="select-none font-semibold text-[#00e676]">$</span>
              <div className="flex flex-1 items-center">
                {inputValue.length === 0 && !isInputFocused && (
                  <span
                    className="terminal-cursor mr-2 inline-block h-4 w-2 shrink-0 bg-[#00e676]/85"
                    aria-hidden="true"
                  />
                )}
                <input
                  ref={inputRef}
                  id="terminal-command-input"
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={handleInputKeyDown}
                  onFocus={() => setIsInputFocused(true)}
                  onBlur={() => setIsInputFocused(false)}
                  placeholder="type a command (help, projects, about...)"
                  autoComplete="off"
                  autoCapitalize="off"
                  spellCheck={false}
                  className="w-full bg-transparent font-mono text-xs text-[#e8f0eb] caret-[#00e676] placeholder:text-[#788b80] focus:outline-none sm:text-[13px]"
                />
              </div>
            </form>
          )}
        </div>
      </div>

      {/* Quick Command Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[rgba(0,230,118,0.12)] bg-[#0d1210]/90 px-4 py-2.5 sm:px-6">
        <span className="font-mono text-[11px] text-[#788b80]">
          commands:
        </span>
        <div className="flex flex-wrap items-center gap-1.5">
          {QUICK_COMMANDS.map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={() => {
                if (!isTypingComplete) handleSkip();
                executeCommand(cmd);
              }}
              className="rounded border border-[rgba(0,230,118,0.14)] bg-[#080b0a] px-2 py-0.5 font-mono text-[11px] text-[#84948a] transition-colors hover:border-[rgba(0,230,118,0.38)] hover:text-[#00e676] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00e676]"
            >
              {cmd}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
