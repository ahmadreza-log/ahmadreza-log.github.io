import { useEffect, useRef, useState } from 'react'
import { profile } from './data/portfolio'

export const reduced = matchMedia('(prefers-reduced-motion: reduce)')

export function Boot() {
  const [show, toggle] = useState(() => {
    try {
      return !reduced.matches && !sessionStorage.getItem('booted')
    } catch {
      return false
    }
  })
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    if (!show) {
      document.getElementById('cmd')?.focus({ preventScroll: true })
      return
    }
    sessionStorage.setItem('booted', '1')
    dialog.current?.showModal()
    const skip = (event?: KeyboardEvent) => {
      event?.preventDefault()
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

export function Matrix() {
  const canvas = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const el = canvas.current!
    const ctx = el.getContext('2d')!
    let drops: number[]
    function resize() {
      el.width = innerWidth
      el.height = innerHeight
      drops = Array.from(
        { length: Math.ceil(innerWidth / 18) },
        () => Math.random() * innerHeight,
      )
      ctx.font = '16px ' + getComputedStyle(el).fontFamily
    }
    resize()
    window.addEventListener('resize', resize)
    const timer = setInterval(() => {
      ctx.fillStyle = '#0002'
      ctx.fillRect(0, 0, el.width, el.height)
      ctx.fillStyle = '#39ff14'
      drops.forEach((y, i) => {
        ctx.fillText(Math.random().toString(36)[2], i * 18, y)
        drops[i] = y > el.height && Math.random() < 0.08 ? 0 : y + 18
      })
    }, 85)
    return () => {
      clearInterval(timer)
      window.removeEventListener('resize', resize)
    }
  }, [])
  return (
    <canvas
      ref={canvas}
      aria-hidden
      className="fixed inset-0 opacity-15 pointer-events-none motion-reduce:hidden"
    />
  )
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
      onClick={meow}
      aria-label="Pet the pixel cat wearing headphones on a vintage computer"
    >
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
        {!!reaction && <b>meow!</b>}
      </span>
    </button>
  )
}

export function useSound() {
  const [enabled, toggle] = useState(false)
  const context = useRef<AudioContext | null>(null)
  function tone() {
    const audio = context.current
    if (!audio) return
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
    if (!enabled) {
      context.current ??= new AudioContext()
      void context.current.resume()
      tone()
    }
    toggle(!enabled)
  }
  return {
    enabled,
    switchSound,
    beep: () => {
      if (enabled) tone()
    },
  }
}
