import { isSecret } from './secrets'
import { useSyncExternalStore } from 'react'

const key = 'ahmadreza_portfolio_preferences_v1'
export const green = '#39FF14'
export const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const defaults = {
  version: 1,
  primaryColor: green,
  theme: 'default',
  soundEnabled: false,
  matrixEnabled: false,
  crtEnabled: true,
  animationsEnabled: true,
  bootCompleted: false,
  commandHistory: [] as string[],
  snakeHighScore: 0,
}
type Settings = typeof defaults

function read(storage: 'localStorage' | 'sessionStorage', name: string) {
  try {
    return JSON.parse(window[storage].getItem(name) ?? 'null')
  } catch {
    return null
  }
}

// Persist only recognized commands, never arbitrary pasted input.
export function safeCommand(value: unknown): value is string {
  if (typeof value !== 'string' || value.length > 256) return false
  const name = value.toLowerCase()
  if (name === 'clearhistory' || name === 'resetprefs') return false
  return (
    isSecret(name) ||
    /^(help|whoami|skills|services|experience|xp|sound|projects|contact|socials|resume|clear|neofetch|banner|cat|reboot|exit|color (reset|random|#?([\da-f]{3}|[\da-f]{6})))$/.test(
      name,
    )
  )
}

function restore() {
  const saved = read('localStorage', key)
  const data = saved?.version === 1 ? saved : {}
  const prefs = { ...defaults }
  for (const k of [
    'soundEnabled',
    'matrixEnabled',
    'crtEnabled',
    'animationsEnabled',
    'bootCompleted',
  ] as const)
    if (typeof data[k] === 'boolean') prefs[k] = data[k]
  if (
    typeof data.primaryColor === 'string' &&
    /^#[\da-f]{6}$/i.test(data.primaryColor)
  )
    prefs.primaryColor = data.primaryColor.toUpperCase()
  if (data.theme === 'light') prefs.theme = 'light'
  if (
    Number.isInteger(data.snakeHighScore) &&
    data.snakeHighScore >= 0 &&
    data.snakeHighScore <= 397
  )
    prefs.snakeHighScore = data.snakeHighScore
  const history = data.commandHistory ?? read('localStorage', 'shell.history')
  if (Array.isArray(history))
    prefs.commandHistory = history.filter(safeCommand).slice(-100)
  if (!saved && read('sessionStorage', 'booted') === 1)
    prefs.bootCompleted = true
  return prefs
}

export let prefs = restore()
const listeners = new Set<() => void>()
function subscribe(fn: () => void) {
  listeners.add(fn)
  return () => {
    listeners.delete(fn)
  }
}
export function usePreferences() {
  return useSyncExternalStore(subscribe, () => prefs)
}
export function motion() {
  return prefs.animationsEnabled && !reduced.matches
}

function paint(hex: string) {
  const root = document.documentElement
  const rgb = hex
    .slice(1)
    .match(/../g)!
    .map((x) => parseInt(x, 16))
  const linear = rgb
    .map((x) => x / 255)
    .map((x) => (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4))
  const luminance = linear[0] * 0.2126 + linear[1] * 0.7152 + linear[2] * 0.0722
  // Keep the requested hue while lifting dark foregrounds on black.
  const ink =
    luminance < 0.21 ? 'color-mix(in srgb, var(--primary) 48%, white)' : hex
  root.style.setProperty('--primary', hex)
  root.style.setProperty('--green', ink)
  root.classList.toggle('custom', hex !== green)
}

export function save(change: Partial<Settings>) {
  prefs = { ...prefs, ...change }
  if (prefs.theme !== 'light')
    prefs.theme = prefs.primaryColor === green ? 'default' : 'custom'
  document.documentElement.classList.toggle('light', prefs.theme === 'light')
  if (change.primaryColor) paint(prefs.primaryColor)
  document.documentElement.classList.toggle('no-crt', !prefs.crtEnabled)
  document.documentElement.classList.toggle('still', !prefs.animationsEnabled)
  listeners.forEach((fn) => fn())
  try {
    localStorage.setItem(key, JSON.stringify(prefs))
    localStorage.removeItem('shell.history')
    return true
  } catch {
    return false
  }
}
paint(prefs.primaryColor)
save({})

let party: number | undefined
export function stopParty() {
  clearInterval(party)
  party = undefined
  paint(prefs.primaryColor)
}
export function toggleParty() {
  if (prefs.theme === 'light')
    return 'The party starts after dark. Type dark first.'
  if (party !== undefined) {
    stopParty()
    return 'Party off.'
  }
  if (!motion()) return 'Motion disabled.'
  let hue = 0
  party = window.setInterval(() => {
    if (!motion() || hue >= 1080) return stopParty()
    document.documentElement.classList.add('custom')
    document.documentElement.style.setProperty(
      '--green',
      'hsl(' + hue + ' 100% 68%)',
    )
    hue += 8
  }, 100)
  return 'Party on. Run again to stop.'
}

export function reset() {
  stopParty()
  return save(defaults)
}

export function color(arg = '') {
  if (prefs.theme === 'light')
    return 'Type dark to customize your terminal color.'
  const usage = 'Usage: color #RGB | #RRGGBB | random | reset'
  if (!arg) return 'Primary color: ' + prefs.primaryColor + '\n' + usage
  let hex = arg.replace(/^#/, '').toUpperCase()
  if (arg === 'reset') hex = green.slice(1)
  else if (arg === 'random') {
    const channels = [255, 40, Math.floor(Math.random() * 216) + 40]
    const first = Math.floor(Math.random() * 3)
    if (Math.random() < 0.5) channels.reverse()
    hex = [...channels.slice(first), ...channels.slice(0, first)]
      .map((x) => x.toString(16))
      .join('')
      .toUpperCase()
  } else if (!/^[\dA-F]{3}([\dA-F]{3})?$/.test(hex))
    return '[ERROR] Invalid HEX color.\n' + usage
  if (hex.length === 3) hex = [...hex].map((x) => x + x).join('')
  stopParty()
  const ok = save({ primaryColor: '#' + hex })
  return (
    '[OK] Primary color updated to #' +
    hex +
    '\n' +
    (ok
      ? '[OK] Preferences saved locally.'
      : 'Storage unavailable. Session only.')
  )
}
