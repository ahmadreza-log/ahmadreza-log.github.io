import { useState, type ReactNode } from 'react'
import { profile } from './data/portfolio'
import { contacts, socials, invitation } from './data/contact'
import { stats, clients } from './data/work'
import { projects, projectDirectory } from './data/projects'

const paths = {
  user: 'M4 0h4v1h1v4H8v1H4V5H3V1h1zM2 7h8v1h1v4H1V8h1z',
  folder: 'M0 2h5v1h1v1h6v7H0z',
  mail: 'M0 2h12v9H0zM1 3v1h1v1h2v1h4V5h2V4h1V3zM1 5v5h10V5h-1v1H8v1H4V6H2V5z',
  shell: 'M1 1h2v1h1v1h1v1h1v2H5v1H4v1H3v1H1V7h1V6h1V4H2V3H1zM6 9h6v2H6z',
  link: 'M5 1h6v6H9V5H8v1H7v1H6v1H5v1H4v1H3v1H1V9h1V8h1V7h1V6h1V5h1V4h1V3H5z',
  file: 'M2 0h6v1h1v1h1v1h1v9H2zM4 5v1h5V5zM4 8v1h5V8z',
}
type IconName = keyof typeof paths
function Icon({ name }: { name: IconName }) {
  return (
    <svg
      className="glyph"
      aria-hidden
      viewBox="0 0 12 12"
      shapeRendering="crispEdges"
    >
      <path fill="currentColor" fillRule="evenodd" d={paths[name]} />
    </svg>
  )
}
export function Box({
  title,
  icon = 'shell',
  children,
}: {
  title: string
  icon?: IconName
  children: ReactNode
}) {
  return (
    <section className="ascii result">
      <h3>
        <Icon name={icon} />
        {title}
      </h3>
      {children}
    </section>
  )
}
export function Profile() {
  return (
    <Box title={profile.username} icon="user">
      <strong>{profile.fullName}</strong> · {profile.age} · {profile.title}
      <p>{profile.intro}</p>
      <p className="bio">{profile.bio}</p>
      <p>{profile.roles.join(' / ')}</p>
      <p className="bright">{profile.availability}</p>
      <p>{stats}</p>
    </Box>
  )
}
export function Projects() {
  return (
    <Box title="Selected projects" icon="folder">
      {projects.map((p, i) => (
        <details key={p.name} open={i === 0}>
          <summary>
            <Icon name="folder" />
            {String(i + 1).padStart(2, '0')} · {p.name}
          </summary>
          <p>{p.description}</p>
          <p className="bright">{p.stack.join(' / ')}</p>
          {p.preview && (
            <img
              src={p.preview}
              alt={p.name + ' preview'}
              loading="lazy"
              className="max-w-full my-2"
            />
          )}
          {p.live && (
            <a href={p.live} target="_blank" rel="noreferrer">
              Live site ↗
            </a>
          )}{' '}
          {p.github && (
            <a href={p.github} target="_blank" rel="noreferrer">
              Source ↗
            </a>
          )}
        </details>
      ))}
      <p className="bio">
        <strong>Clients</strong> · {clients.join(' · ')}
      </p>
      <p>{stats}</p>
      {projectDirectory && (
        <a href={projectDirectory} target="_blank" rel="noreferrer">
          Client project directory ↗
        </a>
      )}
    </Box>
  )
}
export function Contact({ socialOnly }: { socialOnly: boolean }) {
  const [status, setStatus] = useState('')
  async function copy() {
    try {
      await navigator.clipboard.writeText(contacts.Email)
      setStatus('Email copied.')
    } catch {
      setStatus('Select the email address to copy it.')
    }
  }
  return (
    <Box
      title={socialOnly ? 'Social profiles' : 'Contact'}
      icon={socialOnly ? 'link' : 'mail'}
    >
      {!socialOnly && (
        <>
          <p>{invitation}</p>
          <p className="bright">{profile.availability}</p>
        </>
      )}
      <dl className="addresses">
        {Object.entries(socialOnly ? socials : contacts).map(
          ([name, value]) => {
            if (!value) return null
            const href =
              name === 'Email'
                ? 'mailto:' + value
                : name === 'Phone'
                  ? 'tel:' + value.replaceAll(' ', '')
                  : value
            return (
              <div key={name}>
                <dt>{name}</dt>
                <dd>
                  {name === 'Location' ? (
                    value
                  ) : (
                    <a
                      href={href}
                      target={href.startsWith('https:') ? '_blank' : undefined}
                      rel="noreferrer"
                    >
                      {value}
                    </a>
                  )}
                  {name === 'Email' && (
                    <button onClick={copy} aria-label="Copy email address">
                      [Copy]
                    </button>
                  )}
                </dd>
              </div>
            )
          },
        )}
      </dl>
      <span role="status">{status}</span>
    </Box>
  )
}
