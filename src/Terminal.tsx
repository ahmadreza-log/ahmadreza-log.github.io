import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type KeyboardEvent,
} from "react";
import { profile, domain, prompt } from "./data/portfolio";

import { Box, Contact, Profile, Projects } from "./Results";
import { resume } from "./data/work";
import { Services, Skills, Timeline } from "./Panels";
const help = {
  help: "List commands",
  whoami: "Introduction",
  skills: "Toolkit",
  services: "What I do",
  experience: "Work timeline",
  xp: "Work timeline",
  sound: "Toggle audio",
  projects: "Project directory",
  contact: "Contact details",
  socials: "Profiles",
  resume: "Open resume",
  clear: "Clear screen",
  neofetch: "System info",
  banner: "ASCII title",
  cat: "Meet the cat",
  reboot: "Restart terminal",
  exit: "Close session",
};
const commands = Object.keys(help);
const key = "shell.history";
function readHistory(): string[] {
  try {
    const data = JSON.parse(localStorage.getItem(key) || "[]");
    if (Array.isArray(data))
      return data.filter((x) => typeof x === "string").slice(-100);
  } catch {
    /* Storage may be unavailable in private browsing. */
  }
  return [];
}

function response(command: string, meow: () => void, sound: () => string) {
  switch (command) {
    case "help":
      return (
        <Box title="Commands">
          <CommandList />
          <p className="bright">Tab completes · ↑ ↓ recall · Ctrl+L clears</p>
        </Box>
      );
    case "whoami":
      return <Profile />;
    case "experience":
    case "xp":
      return <Timeline />;
    case "services":
      return <Services />;
    case "sound":
      return sound();
    case "skills":
      return <Skills />;
    case "projects":
      return <Projects />;
    case "contact":
    case "socials":
      return <Contact socialOnly={command === "socials"} />;
    case "resume": {
      if (!resume) return "Resume not published yet.";
      window.open(resume, "_blank", "noopener,noreferrer");
      return (
        <Box title="Resume" icon="file">
          <a href={resume} target="_blank" rel="noreferrer">
            {profile.fullName} · Open PDF ↗
          </a>
        </Box>
      );
    }
    case "neofetch":
      return (
        " /\\_/\\   " +
        profile.username +
        "\n( o.o )  OS     " +
        profile.name +
        " OS 1.0\n > ^ <   Shell  React\n         Display  " +
        innerWidth +
        "×" +
        innerHeight
      );
    case "banner": {
      const line = "+" + "-".repeat(domain.length * 2 + 1) + "+";
      return [line, "| " + domain.split("").join(" ") + " |", line].join("\n");
    }
    case "cat":
      return " /\\_/\\\n( o.o )\n > ^ <";
    case "exit":
      return "The cat has locked the exit. Try a snack.";
    case "sudo":
      return "Permission denied. Nice try, visitor.";
    case "sudo rm -rf /":
      return "Removing universe… Just kidding. Everything is safe.";
    case "hack":
      return "Mainframe secured by one very alert cat.";
    case "coffee":
      return "  ( (\n  ) )\n [___]D\n  ---";
    case "meow":
      meow();
      return "Mrrrp!";
    case "42":
      return "The answer to life, the universe, and everything.";
    default:
      return "Unknown command. Type 'help' for a list.";
  }
}

function CommandList() {
  return (
    <dl className="guide">
      {Object.entries(help).map(([key, label]) => (
        <div key={key}>
          <dt>{key}</dt>
          <dd>{label}</dd>
        </div>
      ))}
    </dl>
  );
}
export function Guide() {
  return (
    <>
      <h2>$ help</h2>
      <CommandList />
    </>
  );
}

export function Terminal({
  meow,
  beep,
  sound,
}: {
  meow: () => void;
  sound: () => string;
  beep: () => void;
}) {
  const [value, set] = useState("");
  const [history, save] = useState(readHistory);
  const [index, move] = useState(history.length);
  const [output, write] = useState<ReactNode[]>([]);
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    window.scrollTo({
      top: document.documentElement.scrollHeight,
      behavior: "instant",
    });
  }, [output, value]);
  useEffect(() => {
    function focus(event: Event) {
      if (
        event.target instanceof Element &&
        event.target.closest("a,input,dialog,summary,button:not(.art)")
      )
        return;
      if (!window.getSelection()?.toString())
        input.current?.focus({ preventScroll: true });
    }
    function focusForTyping(event: globalThis.KeyboardEvent) {
      if (
        event.defaultPrevented ||
        event.ctrlKey ||
        event.metaKey ||
        event.altKey ||
        event.key.length !== 1 ||
        event.target === input.current ||
        (event.key === " " &&
          event.target instanceof Element &&
          event.target.closest("button,summary"))
      )
        return;
      input.current?.focus({ preventScroll: true });
    }
    document.addEventListener("keydown", focusForTyping);
    document.addEventListener("click", focus);
    window.addEventListener("focus", focus);
    return () => {
      document.removeEventListener("keydown", focusForTyping);
      document.removeEventListener("click", focus);
      window.removeEventListener("focus", focus);
    };
  }, []);
  const draft = useRef("");
  function execute() {
    const raw = value.trim();
    if (!raw) return;
    const command = raw.toLowerCase().replace(/\s+/g, " ");
    const next = [...history, raw].slice(-100);
    save(next);
    try {
      localStorage.setItem(key, JSON.stringify(next));
    } catch {
      /* Keep in-memory history. */
    }
    set("");
    move(next.length);
    draft.current = "";
    if (command === "clear") write([]);
    else if (command === "reboot")
      write([
        <Box key="boot" title="System">
          [ OK ] Terminal restarted. Welcome, visitor.
        </Box>,
      ]);
    else {
      const result = response(command, meow, sound);
      write([
        ...output.slice(-99),
        <div key={next.length + "-" + Date.now()}>
          <div className="command">
            {prompt}$ {raw}
          </div>
          {typeof result === "string" ? (
            <Box title={Object.hasOwn(help, command) ? command : "Shell"}>
              {result}
            </Box>
          ) : (
            result
          )}
        </div>,
      ]);
    }
  }
  function keys(e: KeyboardEvent<HTMLInputElement>) {
    if (e.nativeEvent.isComposing) return;
    if (!e.ctrlKey && e.key.length === 1) beep();
    if (e.ctrlKey && e.key.toLowerCase() === "l") {
      write([]);
    } else if (e.key === "ArrowUp" || e.key === "ArrowDown") {
      if (index === history.length) draft.current = value;
      const i = Math.min(
        history.length,
        Math.max(0, index + (e.key === "ArrowUp" ? -1 : 1)),
      );
      move(i);
      set(history[i] ?? draft.current);
    } else if (e.key === "Tab" && !e.shiftKey && value) {
      const matches = commands.filter((k) => k.startsWith(value.toLowerCase()));
      if (!matches.length || matches.includes(value)) return;
      if (matches.length === 1) set(matches[0]);
      else write([...output.slice(-99), matches.join("  ") + "\n"]);
    } else return;
    e.preventDefault();
  }
  return (
    <section className="terminal" aria-label="Interactive terminal">
      <div role="log">{output}</div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          execute();
        }}
        className="flex items-center gap-[1ch]"
      >
        <label htmlFor="cmd">{prompt}$</label>
        <div className="relative grow min-w-0">
          <input
            autoFocus
            id="cmd"
            placeholder=" "
            ref={input}
            aria-label="Terminal command"
            autoComplete="off"
            spellCheck={false}
            autoCapitalize="off"
            enterKeyHint="go"
            maxLength={256}
            value={value}
            onChange={(e) => {
              set(e.target.value);
              move(history.length);
            }}
            onKeyDown={keys}
          />
          {!value && (
            <span className="hint pointer-events-none absolute inset-0 flex items-center">
              <i />
              Type a command
            </span>
          )}
        </div>
      </form>
    </section>
  );
}
