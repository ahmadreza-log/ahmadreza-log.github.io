const secrets = {
  color: 'Show the current color and usage',
  matrix: 'Toggle digital rain',
  hack: 'Run a fictional mainframe simulation',
  coffee: 'Brew a steaming ASCII coffee',
  fish: 'Offer a snack to the system administrator',
  debug: 'Catch a bug before the next release',
  'git blame': 'Find out who broke production',
  duck: 'Consult a rubber duck about your code',
  meow: 'Pet the pixel cat and meet an ASCII cat',
  party: 'Toggle a temporary rainbow theme',
  glitch: 'Distort the signal for a moment',
  '42': 'Reveal the answer to everything',
  sudo: 'Request imaginary admin access',
  'sudo rm -rf /': 'Simulate deletion without touching any files',
  whoareyou: 'Meet the voice behind the prompt',
  dice: 'Roll a six-sided die',
  flip: 'Toss a coin',
  fortune: 'Get a random bit of developer wisdom',
  snake: 'Play with arrows or touch. Esc exits',
  crt: 'Toggle CRT scanlines',
  animations: 'Toggle motion effects',
  clearhistory: 'Erase saved command history',
  resetprefs: 'Reset preferences after confirmation',
}

export function isSecret(command: string): command is keyof typeof secrets {
  return Object.hasOwn(secrets, command)
}

export function printSecretAccess() {
  const rows = Object.entries(secrets).flatMap(([name, description]) => {
    const lines = [[name, description]]
    if (name === 'color')
      lines.push(
        [name + ' #RGB | #RRGGBB', 'Set a hex color (# optional)'],
        [name + ' random', 'Pick a random neon color'],
        [name + ' reset', 'Restore the original green'],
      )
    return lines
  })
  const width = Math.max(...rows.map(([syntax]) => syntax.length))
  const list = rows
    .map(
      ([syntax, description]) =>
        '  $ ' + syntax.padEnd(width) + '  ' + description,
    )
    .join('\n')
  const base = 'background:#000;color:#39ff14;font:13px/1.5 Consolas,monospace;'
  const pale = base + 'color:#b2ffa0;'
  console.log(
    `%c  AHMADREZA // SECRET ACCESS GRANTED  %c
       _____
      /     \\
     / (o o) \\
    /__|___|__\\
    |   >_    |
    |_________|
   /___________\\
%c
  Oh, so you're a developer? 👀

  Since you've opened the console, here's your reward.
  You've unlocked the secret terminal commands.
  Welcome to the other side, hacker.

%c${list}
%c
  Try these commands in the website terminal.
  Keep this between us. Happy hacking! ;)`,
    base + 'font-size:16px;font-weight:bold;border:1px solid #39ff14;',
    base,
    pale,
    base,
    pale,
  )
}
