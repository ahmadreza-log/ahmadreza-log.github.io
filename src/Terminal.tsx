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
import {
  safeCommand,
  color,
  prefs,
  reset,
  save,
  toggleParty,
  stopParty,
  motion,
} from "./preferences";
import { pick, fortune, sequence, dice } from "./Extras";
import { Snake } from "./Snake";

import { isSecret } from "./secrets";

function resolveCommand(input: string) {
  if (input === "light mode") return "light";
  if (input === "dark mode") return "dark";
  if (input.startsWith("color ")) return "color";
  if (isSecret(input)) return input;
  if (Object.hasOwn(help, input)) return input as keyof typeof help;
  return null;
}

function response(
  command: Exclude<
    ReturnType<typeof resolveCommand>,
    "snake" | "clear" | "reboot"
  >,
  argument: string,
  meow: () => void,
  sound: () => string,
) {
  switch (command) {
    case "light":
      return prefs.theme === "light" ? (
        "Already bright enough. Type dark to return."
      ) : (
        <LightWarning />
      );
    case "dark":
      if (prefs.theme !== "light") return "Already in dark mode.";
      save({ theme: "default" });
      return "Told ya!! :D";
    case "color":
      return color(argument);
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
      return "Permission denied.\nThis incident will be reported to Ahmadreza.";
    case "sudo rm -rf /":
    case "hack":
      return sequence(command !== "hack");
    case "coffee":
      return (
        <Box title="Coffee">
          <span className="steam">{"  ( (\n  ) )"}</span>
          {"\n [___]D\n  ---"}
        </Box>
      );
    case "fish":
      meow();
      return (
        <Box title="Snack delivery">
          <span className="snack">{" ><> "}</span>
          {
            " /\\_/\\\n      ( ^.^ )\n      >     <\n[OK] One byte consumed. Root access still denied."
          }
        </Box>
      );
    case "git blame":
      return "a11ce  Ahmadreza  // TODO: secure keyboard\nca7ca  cat        // fdssssssssssssssssss\nca7ca  cat        // Approved. Merge now.";
    case "duck":
      return (
        <Box title="Rubber duck support">
          {"  __\n<(o )___\n ( ._> /\n  \`---'\n\n"}
          {pick([
            "Tell me what the loop does on its LAST pass.",
            "What happens if the list is empty?",
            "Read the error out loud. Yes, the second line too.",
            "What did you change just before it started working?",
          ])}
          {"\n\n[Invoice] One breadcrumb."}
        </Box>
      );
    case "debug":
      return <BugHunt />;
    case "meow":
      meow();
      return " /\\_/\\\n( " + pick(["^.^", "o.o", "-.-", "O.O"]) + " )\n > ^ <";
    case "whoareyou":
      return "I'm Ahmadreza's digital alter ego.\nPowered by caffeine and questionable life decisions.";
    case "dice":
      return dice();
    case "flip":
      return pick(["Heads", "Tails"]);
    case "fortune":
      return fortune();
    case "party":
      return toggleParty();
    case "glitch":
      if (motion())
        document.body.animate(
          [
            { transform: "none" },
            { transform: "translateX(2px)" },
            { transform: "translateX(-2px)" },
            { transform: "none" },
          ],
          { duration: 140, iterations: 3, easing: "steps(3)" },
        );
      return "Signal restored.";
    case "matrix":
      save({ matrixEnabled: !prefs.matrixEnabled });
      return prefs.matrixEnabled ? "Matrix on" : "Matrix off";
    case "crt":
      save({ crtEnabled: !prefs.crtEnabled });
      return prefs.crtEnabled ? "CRT on" : "CRT off";
    case "animations":
      stopParty();
      save({ animationsEnabled: !prefs.animationsEnabled });
      return prefs.animationsEnabled ? "Animations on" : "Animations off";
    case "clearhistory":
      return "Command history cleared.";
    case "resetprefs":
      return "Reset all portfolio preferences? [y/N]";
    case "42":
      return "The answer to life, the universe, and everything.";
    case null:
      return "Unknown command. Type 'help' for a list.";
  }
  return command satisfies never;
}

function LightWarning() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [lastChance, setLastChance] = useState(false);
  const [result, setResult] = useState("");
  useEffect(() => {
    dialog.current?.showModal();
  }, []);

  if (result) return <Box title="Display">{result}</Box>;
  return (
    <dialog
      ref={dialog}
      className="warning"
      aria-labelledby="warning-title"
      aria-describedby="warning-message"
      onClose={(event) => {
        if (event.currentTarget.returnValue === "light") {
          stopParty();
          save({ theme: "light" });
          setResult("Light mode enabled. Type dark to return.");
        } else setResult("Dark mode retained. The cat approves.");
        document.getElementById("cmd")?.focus();
      }}
    >
      <h2 id="warning-title">
        [!] SHELL WARNING · {lastChance ? "2/2" : "1/2"}
      </h2>
      <p id="warning-message" aria-live="polite">
        {lastChance
          ? "Dude, think again. It's not good for your eyes!"
          : "Even Microsoft doesn't use light mode for the shell. Are you sure?"}
      </p>
      <button
        onClick={() =>
          lastChance ? dialog.current?.close("light") : setLastChance(true)
        }
      >
        {lastChance ? "Light mode" : "Yes"}
      </button>
      <button onClick={() => dialog.current?.close()}>Cancel</button>
    </dialog>
  );
}

function BugHunt() {
  const [hits, hit] = useState(0);
  return (
    <Box title="Production bug">
      <p>
        {
          [
            "One bug found. Tap it to patch.",
            "It moved to staging.",
            "It works on my machine. Try again.",
            "[OK] Fixed! The bug is now a feature.",
          ][hits]
        }
      </p>
      {hits < 3 && (
        <div className="bug-track">
          <button
            type="button"
            aria-label="Catch bug"
            style={{ marginLeft: ["0%", "65%", "32%"][hits] }}
            onClick={() => hit((n) => n + 1)}
          >
            {"=(:)="}
          </button>
        </div>
      )}
    </Box>
  );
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
  const history = prefs.commandHistory;
  const [confirming, confirm] = useState(false);
  const [playing, play] = useState(false);
  const [index, move] = useState(history.length);
  const [output, write] = useState<ReactNode[]>([]);
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    window.scrollTo({
      top: document.documentElement.scrollHeight,
      behavior: "instant",
    });
  }, [output, value, playing]);
  useEffect(() => {
    if (!playing) input.current?.focus({ preventScroll: true });
  }, [playing]);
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
    if (!raw && !confirming) return;
    const normalized = raw.toLowerCase().replace(/\s+/g, " ");
    const command = resolveCommand(normalized);
    const approved = confirming && /^(y|yes)$/.test(normalized);
    confirm(!confirming && command === "resetprefs");
    const next =
      approved || (command === "clearhistory" && !confirming)
        ? []
        : confirming || !safeCommand(raw)
          ? history
          : [...history, raw].slice(-100);
    if (!confirming) save({ commandHistory: next });
    set("");
    move(next.length);
    draft.current = "";
    if (confirming) {
      const status = approved
        ? reset()
          ? "Preferences reset."
          : "Reset for this session only."
        : "Reset cancelled.";
      write([
        ...output,
        <Box key={Date.now()} title="Preferences">
          {status}
        </Box>,
      ]);
      return;
    }
    if (command === "snake") {
      play(true);
      return;
    }
    if (command === "clear") write([]);
    else if (command === "reboot")
      write([
        <Box key="boot" title="System">
          [ OK ] Terminal restarted. Welcome, visitor.
        </Box>,
      ]);
    else {
      const result = response(command, normalized.slice(6), meow, sound);
      write([
        ...output.slice(-99),
        <div key={next.length + "-" + Date.now()}>
          <div className="command">
            {prompt}$ {raw}
          </div>
          {typeof result === "string" ? (
            <Box
              title={
                command && Object.hasOwn(help, command) ? command : "Shell"
              }
            >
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
      {playing ? (
        <Snake exit={() => play(false)} />
      ) : (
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
      )}
    </section>
  );
}
