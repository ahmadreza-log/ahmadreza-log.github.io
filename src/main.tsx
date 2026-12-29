import { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Boot, PixelCat, useSound } from './Effects'
import { Guide, Terminal } from './Terminal'
import { profile, domain, prompt } from './data/portfolio'
import { PixelClock } from './PixelClock'
import { Services } from './Panels'
import './style.css'
import { printSecretAccess } from './secrets'
import { usePreferences, motion } from './preferences'
import { Rain } from './Extras'

function Header() {
  return (
    <header className="flex items-center">
      <img width="40" src="./alien.svg" alt="" />
      {prompt}
      <span className="ml-auto flex items-center">
        <i className="dot" />
        SYSTEM ONLINE
      </span>
    </header>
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
  const prefs = usePreferences()
  const audio = useSound()
  useEffect(() => {
    const original = document.title
    const title = profile.fullName + ' | ' + profile.title
    const loop = title + ' | '
    let offset = 0
    const id = setInterval(() => {
      offset = !motion() ? 0 : (offset + 1) % loop.length
      document.title = (loop.slice(offset) + loop.slice(0, offset)).slice(
        0,
        title.length,
      )
    }, 1000)
    return () => {
      clearInterval(id)
      document.title = original
    }
  }, [])
  const [reaction, react] = useState(0)
  function meow() {
    react((n) => n + 1)
    audio.beep()
  }
  return (
    <>
      {prefs.matrixEnabled && <Rain key={String(prefs.animationsEnabled)} />}
      <Boot />
      <Header />
      <main>
        <section className="hero grid items-center">
          <div>
            <h2>$ whoami</h2>
            <h1
              style={{ fontSize: 'min(3rem, ' + 162 / domain.length + 'cqi)' }}
            >
              {domain}
            </h1>
            <p className="job">{profile.title}</p>
            <p className="intro">{profile.intro}</p>
            <div className="info">
              <Services />
              <PixelClock />
            </div>
            <Guide />
          </div>
          <PixelCat reaction={reaction} meow={meow} />
        </section>
        <Terminal
          meow={meow}
          beep={audio.beep}
          sound={() => {
            audio.switchSound()
            return audio.enabled ? 'Sound off' : 'Sound on'
          }}
        />
      </main>
      <Footer />
    </>
  )
}
printSecretAccess()
createRoot(document.getElementById('root')!).render(<App />)
