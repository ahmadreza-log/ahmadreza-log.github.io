import { useEffect, useRef, useState } from 'react'
import { profile } from './data/portfolio'

import { prefs, save, motion } from './preferences'

export function Boot() {
  const [show, toggle] = useState(() => motion() && !prefs.bootCompleted)
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    if (!show) {
      document.getElementById('cmd')?.focus({ preventScroll: true })
      return
    }
    save({ bootCompleted: true })
    dialog.current?.showModal()
    const skip = (event?: KeyboardEvent) => {
      if (event?.key !== 'F12') event?.preventDefault()
      toggle(false)
    }
    const timer = setTimeout(skip, 1750)
    window.addEventListener('keydown', skip)
    return () => {
      clearTimeout(timer)
      window.removeEventListener('keydown', skip)
    }
  }, [show])
  return show ? (
    <dialog
      ref={dialog}
      onClick={() => toggle(false)}
      aria-label="System startup, click or press any key to skip"
    >
      {[
        profile.name.toUpperCase() + ' OS v1.0.0',
        '[ OK ] Initializing system…',
        '[ OK ] Loading portfolio modules…',
        '[ OK ] Mounting projects…',
        '[ OK ] Starting terminal…',
        '[ OK ] System ready.',
        'Welcome, visitor.',
      ].map((s, i) => (
        <p key={s} style={{ animationDelay: i * 0.21 + 's' }}>
          {s}
        </p>
      ))}
      <small>Press any key to skip █</small>
    </dialog>
  ) : null
}

const stars = Array.from({ length: 26 }, (_, i) => ({
  left: (i % 2 ? 4 + Math.random() * 21 : 76 + Math.random() * 23) + '%',
  top: Math.random() * 78 + '%',
  animationDelay: -Math.random() * 5 + 's',
}))

export function PixelCat({
  reaction,
  meow,
}: {
  reaction: number
  meow: () => void
}) {
  return (
    <button
      className="art"
      data-royal-decree={
        reaction && reaction % 5 === 0
          ? 'Crown recovered. You are now a member of the royal litter. Salary: 404 fish not found.'
          : 'Pet me to reclaim the crown. Pats remaining: ' + (5 - (reaction % 5))
      }
      onClick={meow}
      aria-label="Pet the pixel cat wearing headphones on a vintage computer"
    >
      <svg width="0" height="0" aria-hidden>
        <filter id="tint" colorInterpolationFilters="sRGB">
          <feColorMatrix
            values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 1 0 0 0"
            result="mask"
          />
          <feFlood floodColor="currentColor" />
          <feComposite in2="mask" operator="in" />
        </filter>
      </svg>
      {stars.map((style, i) => (
        <i key={i} style={style} />
      ))}
      <span key={reaction} className={reaction ? 'sprite jump' : 'sprite'}>
        <span className="base" />
        <span className="tail" />
        <span className="ear" />
        <span className="eyes" />
        <span className="screen" />
        <span className="cursor" />
        {!!reaction &&
          (reaction % 5 === 0 ? (
            <svg
              className="crown"
              viewBox="0 0 11 7"
              fill="currentColor"
              aria-hidden
            >
              <path d="M0 1h1v1h1v1h1V2h1V1h1V0h1v1h1v1h1v1h1V2h1V1h1v3h-1v3H1V4H0z" />
              <path fill="black" d="M2 5h7v1H2z" />
            </svg>
          ) : (
            <b>{['purr', 'meow!', 'mrrp', 'sudo?', '...'][reaction % 5]}</b>
          ))}
      </span>
    </button>
  )
}

export function useSound() {
  const enabled = prefs.soundEnabled
  const context = useRef<AudioContext | null>(null)
  function tone() {
    if (!window.AudioContext) return
    const audio = (context.current ??= new AudioContext())
    if (audio.state === 'suspended') void audio.resume()
    const wave = audio.createOscillator()
    const gain = audio.createGain()
    wave.type = 'square'
    wave.frequency.value = 520 + Math.random() * 180
    gain.gain.value = 0.025
    gain.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + 0.045)
    wave.connect(gain).connect(audio.destination)
    wave.start()
    wave.stop(audio.currentTime + 0.05)
  }
  function switchSound() {
    if (!enabled) tone()
    save({ soundEnabled: !enabled })
  }
  return {
    enabled,
    switchSound,
    beep: () => {
      if (enabled) tone()
    },
  }
}
