export const profile = {
  name: 'Ahmadreza',
  fullName: 'Ahmadreza Ebrahimi',
  username: 'ahmadreza@dev',
  title: 'Web Designer & Developer',
  intro: 'Based in Tehran, Iran.',
  bio: "I'm a coffee lover who's spent over a decade exploring the web. Now I want to make it better. My story began with learning, and I'm still learning every day.",
  services:
    'Website design and development, UI and UX design, SEO, digital marketing and content creation.',
  experience: [
    'Work history (Solar Hijri years)',
    '1392–present  Freelance web designer and developer',
    '1399  Web Negaran Parseh — WordPress designer',
    '1401  Negah No Digital Marketing Agency — WordPress designer and developer',
    '1402–1403  Faramoj — Web design specialist',
    '1403–1404  Artin Fanavaran Barkhat — Next.js and WordPress designer and developer',
    '1404–present  Petrogerayesh — WordPress designer and developer',
  ].join('\n'),
  skills: {
    Frontend: 'HTML5, CSS3, JavaScript, React, Next.js',
    Backend: 'PHP, Python, Node.js',
    Frameworks: 'Django, Express',
    Databases: 'MySQL, SQLite, MongoDB',
    CMS: 'WordPress',
    Tools: 'Git, Figma, Jira',
  },
  email: 'ahmadreza.log@gmail.com',
  phone: '+98 939 0877 876',
  socials: {
    GitHub: 'https://github.com/ahmadreza-log',
    Telegram: 'https://t.me/ahmadreza_log',
    WhatsApp: 'https://wa.me/989390877876',
  },
  resume: 'https://ahmadreza-me.vercel.app/files/cv.pdf',
  projects: 'https://ahmadreza-me.vercel.app/projects',
}
export const prompt = profile.username + ':~'
export const domain = profile.name.toUpperCase() + '.DEV'
export const skills = Object.entries(profile.skills)
  .map(([key, value]) => key + '  ' + value)
  .join('\n')
export const contacts = {
  Email: profile.email,
  Phone: profile.phone,
  ...profile.socials,
}
