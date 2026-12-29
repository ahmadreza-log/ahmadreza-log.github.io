import { useRef, useState, type KeyboardEvent } from 'react'
import {
  profile,
  projects,
  contacts,
  skills,
  domain,
  prompt,
} from './data/portfolio'

const help = {
  help: 'List commands',
  whoami: 'Introduction',
  about: 'Biography',
  skills: 'Toolkit',
  projects: 'Project directory',
  contact: 'Contact details',
  socials: 'Profiles',
  github: 'Open GitHub',
  resume: 'Download résumé',
  clear: 'Clear screen',
  history: 'Command history',
  date: 'Local time',
  pwd: 'Working directory',
  ls: 'List sections',
  neofetch: 'System info',
  banner: 'ASCII title',
  matrix: 'Toggle rain',
  theme: 'Display theme',
  cat: 'Meet the cat',
  reboot: 'Restart terminal',
  exit: 'Close session',
}
const commands = Object.keys(help)
const key = 'shell.history'
function readHistory(): string[] {
  try {
    const data = JSON.parse(localStorage.getItem(key) || '[]')
    if (Array.isArray(data))
      return data.filter((x) => typeof x === 'string').slice(-100)
  } catch {
    /* Storage may be unavailable in private browsing. */
  }
  return []
}

function response(
  command: string,
  history: string[],
  meow: () => void,
  rain: () => string,
) {
  switch (command) {
    case 'help':
      return Object.entries(help)
        .map(([k, v]) => k.padEnd(10) + v)
        .join('\n')
    case 'whoami':
      return profile.name + ' • ' + profile.title + '\n' + profile.intro
    case 'about':
      return profile.bio
    case 'skills':
      return skills
    case 'projects':
      return projects
        .map(
          (p) =>
            p.name +
            (p.sample ? ' (sample)' : '') +
            ' — ' +
            p.stack +
            '\n' +
            p.description,
        )
        .join('\n')
    case 'contact':
    case 'socials':
      return Object.entries(command === 'contact' ? contacts : profile.socials)
        .map(([k, v]) => k + '  ' + (v || 'Not published'))
        .join('\n')
    case 'github':
      if (!profile.socials.GitHub) return 'GitHub profile not published.'
      window.open(profile.socials.GitHub, '_blank', 'noopener,noreferrer')
      return profile.socials.GitHub
    case 'resume': {
      if (!profile.resume) return 'Résumé not published yet.'
      const a = document.createElement('a')
      a.href = profile.resume
      a.download = ''
      a.click()
      return 'Downloading résumé…'
    }
    case 'history':
      return history.map((line, i) => i + 1 + '  ' + line).join('\n')
    case 'date':
      return new Date().toLocaleString()
    case 'pwd':
      return '/home/' + profile.username.split('@')[0]
    case 'ls':
      return 'projects/  about.txt  skills.json  contact.txt'
    case 'neofetch':
      return (
        ' /\\_/\\   ' +
        profile.username +
        '\n( o.o )  OS     ' +
        profile.name +
        ' OS 1.0\n > ^ <   Shell  React\n         Display  ' +
        innerWidth +
        '×' +
        innerHeight
      )
    case 'banner': {
      const line = '+' + '-'.repeat(domain.length * 2 + 1) + '+'
      return [line, '| ' + domain.split('').join(' ') + ' |', line].join('\n')
    }
    case 'matrix':
      return rain()
    case 'theme':
      return 'Green phosphor CRT • #39ff14 on #000000'
    case 'cat':
      return ' /\\_/\\\n( o.o )\n > ^ <'
    case 'exit':
      return 'The cat has locked the exit. Try a snack.'
    case 'sudo':
      return 'Permission denied. Nice try, visitor.'
    case 'sudo rm -rf /':
      return 'Removing universe… Just kidding. Everything is safe.'
    case 'hack':
      return 'Mainframe secured by one very alert cat.'
    case 'coffee':
      return '  ( (\n  ) )\n [___]D\n  ---'
    case 'meow':
      meow()
      return 'Mrrrp!'
    case '42':
      return 'The answer to life, the universe, and everything.'
    default:
      return "Unknown command. Type 'help' for a list."
  }
}

export function Terminal({
  meow,
  rain,
  beep,
}: {
  meow: () => void
  rain: () => string
  beep: () => void
}) {
  const [value, set] = useState('')
  const [history, save] = useState(readHistory)
  const [index, move] = useState(history.length)
  const [output, write] = useState('')
  const input = useRef<HTMLInputElement>(null)
  const draft = useRef('')
  function execute() {
    const raw = value.trim()
    if (!raw) return
    const command = raw.toLowerCase().replace(/\s+/g, ' ')
    const next = [...history, raw].slice(-100)
    save(next)
    try {
      localStorage.setItem(key, JSON.stringify(next))
    } catch {
      /* Keep in-memory history. */
    }
    set('')
    move(next.length)
    draft.current = ''
    if (command === 'clear') write('')
    else if (command === 'reboot')
      write('[ OK ] Terminal restarted. Welcome, visitor.\n')
    else
      write(
        (
          output +
          prompt +
          '$ ' +
          raw +
          '\n' +
          response(command, next, meow, rain) +
          '\n\n'
        ).slice(-30000),
      )
    requestAnimationFrame(() =>
      input.current?.scrollIntoView({ block: 'nearest' }),
    )
  }
  function keys(e: KeyboardEvent<HTMLInputElement>) {
    if (e.nativeEvent.isComposing) return
    if (!e.ctrlKey && e.key.length === 1) beep()
    if (e.ctrlKey && e.key.toLowerCase() === 'l') write('')
    else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      if (index === history.length) draft.current = value
      const i = Math.min(
        history.length,
        Math.max(0, index + (e.key === 'ArrowUp' ? -1 : 1)),
      )
      move(i)
      set(history[i] ?? draft.current)
    } else if (e.key === 'Tab' && !e.shiftKey && value) {
      const matches = commands.filter((k) => k.startsWith(value.toLowerCase()))
      if (!matches.length || matches.includes(value)) return
      if (matches.length === 1) set(matches[0])
      else write(output + matches.join('  ') + '\n')
    } else return
    e.preventDefault()
  }
  return (
    <section
      className="terminal"
      aria-label="Interactive terminal"
      onClick={() => {
        if (!window.getSelection()?.toString()) input.current?.focus()
      }}
    >
      <pre
        role="log"
        ref={(el) => {
          if (el) el.scrollTop = el.scrollHeight
        }}
      >
        {output}
      </pre>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          execute()
        }}
        className="flex items-center gap-[1ch]"
      >
        <label htmlFor="cmd">{prompt}$</label>
        <div className="relative grow min-w-0">
          <input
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
              set(e.target.value)
              move(history.length)
            }}
            onKeyDown={keys}
          />
          {!value && (
            <span className="hint pointer-events-none absolute inset-0 flex items-center">
              <i />
              Type 'help' to start
            </span>
          )}
        </div>
      </form>
    </section>
  )
}
