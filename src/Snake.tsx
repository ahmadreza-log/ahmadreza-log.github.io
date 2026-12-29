import { useEffect, useRef, useState } from 'react'
import { prefs, save } from './preferences'

const arrows: Record<string, number> = {
  ArrowLeft: -1,
  ArrowUp: -20,
  ArrowDown: 20,
  ArrowRight: 1,
}
function fresh() {
  return { body: [207, 206, 205], food: 211, direction: 0, over: false }
}

export function Snake({ exit }: { exit: () => void }) {
  const [game, set] = useState(fresh)
  const turn = useRef(0)
  const panel = useRef<HTMLDivElement>(null)
  function steer(direction: number) {
    if (direction !== -(game.direction || 1)) turn.current = direction
    if (!game.direction) set({ ...game, direction: turn.current })
  }
  useEffect(() => {
    panel.current?.focus()
    const frame = requestAnimationFrame(() =>
      panel.current?.scrollIntoView({ block: 'center', behavior: 'instant' }),
    )
    return () => cancelAnimationFrame(frame)
  }, [])
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (e.key === 'Escape') exit()
      if (Object.hasOwn(arrows, e.key)) {
        e.preventDefault()
        steer(arrows[e.key])
      }
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  })
  useEffect(() => {
    if (!game.direction || game.over) return
    const id = setTimeout(() => {
      const direction = turn.current
      const head = game.body[0]
      const next = head + direction
      const ate = next === game.food
      const body = ate ? game.body : game.body.slice(0, -1)
      if (
        next < 0 ||
        next >= 400 ||
        Math.abs((next % 20) - (head % 20)) > 1 ||
        body.includes(next)
      ) {
        set({ ...game, over: true })
        return
      }
      const cells = [next, ...body]
      let food = game.food
      if (ate) {
        if (cells.length - 3 > prefs.snakeHighScore)
          save({ snakeHighScore: cells.length - 3 })
        const free = Array.from({ length: 400 }, (_, i) => i).filter(
          (i) => !cells.includes(i),
        )
        food = free[Math.floor(Math.random() * free.length)] ?? -1
      }
      set({ body: cells, direction, food, over: food === -1 })
    }, 180)
    return () => clearTimeout(id)
  }, [game])
  return (
    <div ref={panel} tabIndex={-1} className="snake ascii">
      <h3>Snake</h3>
      Score {game.body.length - 3} / Best {prefs.snakeHighScore}
      <svg viewBox="0 0 200 200" fill="currentColor" aria-label="Snake board">
        {game.body.map((cell, i) => (
          <rect
            key={cell}
            x={(cell % 20) * 10}
            y={Math.floor(cell / 20) * 10}
            width="9"
            height="9"
            opacity={i ? 0.68 : 1}
          />
        ))}
        {game.food >= 0 && (
          <circle
            cx={(game.food % 20) * 10 + 5}
            cy={Math.floor(game.food / 20) * 10 + 5}
            r="4"
            fill="var(--pale)"
          />
        )}
      </svg>
      {game.over ? (
        <button
          onClick={() => {
            turn.current = 0
            set(fresh())
          }}
        >
          {game.food < 0 ? 'You win' : 'Game over'} / Retry
        </button>
      ) : (
        <div>
          {Object.keys(arrows).map((key, i) => (
            <button
              key={key}
              aria-label={key}
              onClick={() => steer(arrows[key])}
            >
              {'←↑↓→'[i]}
            </button>
          ))}
        </div>
      )}
      <button onClick={exit}>Exit [Esc]</button>
    </div>
  )
}
