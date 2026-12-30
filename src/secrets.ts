const secrets = {
  light: 'Light mode',
  dark: 'Dark mode',
  color: 'Current color',
  matrix: 'Digital rain',
  hack: 'Mainframe',
  coffee: 'Coffee break',
  fish: 'Snack time',
  debug: 'Bug hunt',
  'git blame': 'Whodunit?',
  duck: 'Code review',
  meow: 'Cat talk',
  party: 'Party mode',
  glitch: 'Bad signal',
  '42': 'Big question',
  sudo: 'Admin access',
  'sudo rm -rf /': 'Simulation only',
  whoareyou: 'Identity check',
  dice: 'Roll a die',
  flip: 'Coin toss',
  fortune: 'Daily wisdom',
  snake: 'Arcade',
  crt: 'Scanlines',
  animations: 'Motion',
  clearhistory: 'Clear history',
  resetprefs: 'Reset settings',
}

export function isSecret(command: string): command is keyof typeof secrets {
  return Object.hasOwn(secrets, command)
}

export function printSecretAccess() {
  const rows = Object.entries(secrets).flatMap(([name, description]) => {
    const lines = [[name, description]]
    if (name === 'color')
      lines.push(
        [name + ' #RGB | #RRGGBB', 'Hex color'],
        [name + ' random', 'Random neon'],
        [name + ' reset', 'Default green'],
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
  You made it in! There's more to discover here.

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
