import { useEffect, useRef } from 'react'
import { Box } from './Results'
import { motion, reduced } from './preferences'

export function Rain() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current!
    const ctx = canvas.getContext('2d')!
    let drops: number[] = []
    let timer: number
    function draw() {
      if (document.hidden) return
      ctx.fillStyle = 'rgba(0,0,0,.12)'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      ctx.fillStyle = getComputedStyle(canvas).color
      drops.forEach((y, i) => {
        ctx.fillText(
          String.fromCharCode(33 + Math.floor(Math.random() * 94)),
          i * 18,
          y,
        )
        drops[i] = y > canvas.height && Math.random() < 0.08 ? 0 : y + 18
      })
    }
    function start() {
      clearInterval(timer)
      canvas.width = innerWidth
      canvas.height = innerHeight
      ctx.font = '15px monospace'
      drops = Array.from(
        { length: Math.ceil(innerWidth / 18) },
        () => Math.random() * innerHeight,
      )
      draw()
      if (motion()) timer = window.setInterval(draw, 85)
    }
    start()
    window.addEventListener('resize', start)
    reduced.addEventListener('change', start)
    return () => {
      clearInterval(timer)
      window.removeEventListener('resize', start)
      reduced.removeEventListener('change', start)
    }
  }, [])
  return <canvas aria-hidden ref={ref} className="rain" />
}

const fortunes = [
  'There are two hard things in programming: naming, caching, and counting.',
  'Your future self just requested a comment.',
  'A passing test is worth a thousand screenshots.',
  'The bug is always in the line you skipped.',
  'A cache is a promise to forget later.',
  'Today is a good day to close 47 tabs.',
  'Your code works on my machine. Please ship my machine.',
  'Even a broken clock passes two tests a day.',
  'The compiler has notes on your latest novel.',
  'One more abstraction and we can hide the entire program.',
  'The cloud is just a computer with a monthly bill.',
  'Your rubber duck would like a raise.',
  'You cannot spell recursion without looking up recursion.',
  'Beware the Friday hotfix.',
  'The missing semicolon is on vacation.',
  'A backup is a theory until you restore it.',
  'The best error message tells you what to do next.',
  'That temporary workaround just turned five.',
  'Your coffee has reached end of support.',
  'Somewhere a div is still waiting to be centered.',
]
export function pick(items: string[]) {
  return items[Math.floor(Math.random() * items.length)]
}
export function fortune() {
  return pick(fortunes)
}

export function sequence(deletion: boolean) {
  const lines = deletion
    ? [
        'Removing simulated universe...',
        'Deleting imaginary backups...',
        'Just kidding. Your files are safe.',
      ]
    : [
        'Connecting to mainframe...',
        'Bypassing cardboard firewall...',
        'Downloading more RAM...',
        'Access denied. Nice try, hacker.',
      ]
  return (
    <Box title="Simulation">
      {lines.map((line, i) => (
        <div
          key={line}
          className="step"
          style={{ animationDelay: i * 0.55 + 's' }}
        >
          {'[' +
            '#'.repeat((i + 1) * 2).padEnd(lines.length * 2, '-') +
            '] ' +
            line}
        </div>
      ))}
    </Box>
  )
}

export function dice() {
  const roll = 1 + Math.floor(Math.random() * 6)
  const pair = 'o   o'
  const top = roll >= 4 ? pair : roll >= 2 ? 'o    ' : '     '
  const mid = roll === 6 ? pair : roll % 2 ? '  o  ' : '     '
  return (
    <Box title="Dice">
      <span className="die">
        {['+-----+', top, mid, [...top].reverse().join(''), '+-----+']
          .map((s, i) => (i === 0 || i === 4 ? s : '|' + s + '|'))
          .join('\n')}
      </span>
      {'  ' + roll}
    </Box>
  )
}
