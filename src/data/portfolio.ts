export const profile = {
  name: 'Ahmadreza',
  username: 'ahmadreza@dev',
  title: 'Creative Developer',
  intro: 'I build tools and interactive websites.',
  bio: 'I enjoy building digital experiences, exploring technology, and turning ideas into interactive applications.',
  skills: {
    Frontend: 'React, TypeScript, Tailwind CSS',
    Creative: 'Pixel art, Canvas, CSS animation',
  },
  email: '',
  socials: { GitHub: '', LinkedIn: '', Telegram: '' },
  resume: '',
}

export const projects: {
  name: string
  stack: string
  description: string
  sample?: boolean
  github?: string
  live?: string
  preview?: string
}[] = [
  {
    name: 'Nightshift',
    stack: 'React / Node.js',
    sample: true,
    description:
      'A late-night focus timer that groups work sessions by project and charts weekly patterns.',
  },
  {
    name: 'Pixel Lab',
    stack: 'WebGL / GLSL',
    sample: true,
    description:
      'A shader playground for experimenting with dithering, scanlines and limited color palettes.',
  },
]

export const prompt = profile.username + ':~'
export const domain = profile.name.toUpperCase() + '.DEV'
export const skills = Object.entries(profile.skills)
  .map(([key, value]) => key + '  ' + value)
  .join('\n')
export const contacts = { Email: profile.email, ...profile.socials }
