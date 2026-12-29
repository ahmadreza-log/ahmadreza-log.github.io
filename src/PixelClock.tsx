import { useEffect, useState } from 'react'

const format = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Tehran',
  timeStyle: 'medium',
})

function hand(turn: number, length: number) {
  const angle = turn * 2 * Math.PI
  return Array.from(
    { length },
    (_, i) =>
      'M' +
      Math.round(20 + i * Math.sin(angle)) +
      ' ' +
      Math.round(20 - i * Math.cos(angle)) +
      'h1v1h-1z',
  ).join('')
}

export function PixelClock() {
  const [time, set] = useState(() => format.format(new Date()))
  useEffect(() => {
    const timer = setInterval(() => set(format.format(new Date())), 1000)
    return () => clearInterval(timer)
  }, [])
  const [h, m, s] = time.split(':').map(Number)
  return (
    <section className="clock ascii">
      <h3>Tehran</h3>
      <svg
        aria-hidden
        viewBox="0 0 41 41"
        fill="currentColor"
        shapeRendering="crispEdges"
      >
        <path
          fillRule="evenodd"
          d="M16 0h9v1h4v2h4v2h3v3h2v4h2v4h1v9h-1v4h-2v4h-2v3h-3v2h-4v2h-4v1h-9v-1h-4v-2H8v-2H5v-3H3v-4H1v-4H0v-9h1v-4h2V8h2V5h3V3h4V1h4z M16 1h9v1h4v2h4v2h2v2h2v4h2v4h1v9h-1v4h-2v4h-2v2h-2v2h-4v2h-4v1h-9v-1h-4v-2H8v-2H6v-2H4v-4H2v-4H1v-9h1v-4h2V8h2V6h2V4h4V2h4z"
        />
        {Array.from({ length: 12 }, (_, i) => (
          <rect
            key={i}
            x={20 + Math.round(16 * Math.sin((i * Math.PI) / 6))}
            y={20 + Math.round(16 * Math.cos((i * Math.PI) / 6))}
            width={i % 3 ? 1 : 2}
            height={i % 3 ? 1 : 2}
          />
        ))}
        <path d={hand(s / 60, 15)} fill="var(--line)" />
        <path
          d={hand((h + m / 60) / 12, 10)}
          stroke="currentColor"
          strokeWidth="1"
        />
        <path d={hand(m / 60, 14)} fill="var(--pale)" />
        <rect x="19" y="19" width="3" height="3" />
      </svg>
      <time dateTime={time}>{time}</time>
    </section>
  )
}
