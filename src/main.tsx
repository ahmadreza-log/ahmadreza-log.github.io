import { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Boot, Matrix, PixelCat, reduced, useSound } from './Effects'
import { Terminal } from './Terminal'
import {
  profile,
  projects,
  contacts,
  skills,
  domain,
  prompt,
} from './data/portfolio'
import './style.css'

function Header({ enabled, switchSound }: ReturnType<typeof useSound>) {
  return (
    <header className="flex items-center">
      <img width="40" src="./alien.svg" alt="" />
      {prompt}
      <span className="ml-auto flex items-center">
        <i className="dot" />
        SYSTEM ONLINE
      </span>
      <button
        aria-label="Keyboard sound"
        aria-pressed={enabled}
        onClick={switchSound}
      >
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M1 8h5l6-6v20l-6-6H1z" />
          <path
            d={enabled ? 'M15 7q5 5 0 10M18 3q9 9 0 18' : 'M15 9l7 7m0-7-7 7'}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
        </svg>
      </button>
    </header>
  )
}

function Projects() {
  return (
    <section id="projects" className="panel">
      <h2>
        $ ls projects/{' '}
        {projects.some((p) => p.sample) && <small> [sample entries]</small>}
      </h2>
      {projects.map((p, i) => (
        <details key={p.name}>
          <summary>
            <svg viewBox="0 0 16 13" fill="currentColor" aria-hidden>
              <path d="M0 1h1V0h5v1h1v1h8v1h1v9h-1v1H1v-1H0z" />
            </svg>
            <strong>
              {String(i + 1).padStart(2, '0')}  {p.name}
            </strong>
            <span>{p.stack}</span>
            <b aria-hidden>↗</b>
          </summary>
          <div className="description">
            <p>
              {p.sample && '[Sample] '}
              {p.description}
            </p>
            <p>Stack — {p.stack}</p>
            {p.preview && (
              <img
                loading="lazy"
                className="max-w-full my-4"
                src={p.preview}
                alt={p.name + ' preview'}
              />
            )}
            {p.github && <a href={p.github}>GitHub ↗</a>}{' '}
            {p.live && <a href={p.live}>Live demo ↗</a>}
          </div>
        </details>
      ))}
    </section>
  )
}

function Contact() {
  const [message, set] = useState('')
  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email)
      set('[OK] Email copied to clipboard.')
    } catch {
      set('Clipboard unavailable. Select the address to copy it.')
    }
  }
  return (
    <section id="contact" className="panel">
      <h2>$ cat contact.txt</h2>
      {Object.entries(contacts).map(([name, value]) => (
        <p key={name}>
          &gt; {name} {' '}
          {value ? (
            <a href={name === 'Email' ? 'mailto:' + value : value}>{value}</a>
          ) : (
            '— Not published'
          )}
          {name === 'Email' && value && (
            <button className="ml-3" onClick={copy}>
              [Copy]
            </button>
          )}
        </p>
      ))}
      <div role="status">{message}</div>
    </section>
  )
}

function Footer() {
  const [time, tick] = useState(0)
  useEffect(() => {
    const start = Date.now()
    const id = setInterval(
      () => tick(Math.floor((Date.now() - start) / 1000)),
      1000,
    )
    return () => clearInterval(id)
  }, [])
  const uptime = [
    Math.floor(time / 3600),
    Math.floor(time / 60) % 60,
    time % 60,
  ]
    .map((n) => String(n).padStart(2, '0'))
    .join(':')
  return (
    <footer className="flex flex-wrap items-center justify-between gap-3">
      © {new Date().getFullYear()} {profile.name}
      <span>Built with code & caffeine.</span>
      <span>
        <i className="dot" />
        uptime {uptime}
      </span>
    </footer>
  )
}

function App() {
  const audio = useSound()
  const [reaction, react] = useState(0)
  const [matrix, toggle] = useState(false)
  function rain() {
    if (reduced.matches && !matrix)
      return 'Rain paused by reduced motion settings.'
    toggle(!matrix)
    return matrix ? 'Rain off' : 'Rain on'
  }
  function meow() {
    react((n) => n + 1)
    audio.beep()
  }
  return (
    <>
      <Boot />
      {matrix && <Matrix />}
      <Header {...audio} />
      <main>
        <section className="hero grid items-center">
          <div>
            <h2>$ whoami</h2>
            <h1 style={{ fontSize: 162 / domain.length + 'cqi' }}>{domain}</h1>
            <p className="job">{profile.title}</p>
            <p className="intro">{profile.intro}</p>
            <h2>$ ls ./portfolio</h2>
            <nav className="flex justify-between">
              {['Projects', 'About', 'Contact'].map((s, i) => (
                <a key={s} onClick={audio.beep} href={'#' + s.toLowerCase()}>
                  [{i + 1}] {s}
                </a>
              ))}
            </nav>
          </div>
          <PixelCat reaction={reaction} meow={meow} />
        </section>
        <Projects />
        <Terminal meow={meow} rain={rain} beep={audio.beep} />
        <section id="about" className="panel">
          <h2>$ cat about.txt</h2>
          <p>Hello, I'm {profile.name}.</p>
          <p>{profile.bio}</p>
          <h2 className="mt-6">$ cat skills.json</h2>
          <pre>{skills}</pre>
        </section>
        <Contact />
      </main>
      <Footer />
    </>
  )
}
createRoot(document.getElementById('root')!).render(<App />)
