import { experience, stats } from './data/work'
import { services } from './data/services'
import { skills } from './data/skills'

export function Services() {
  return (
    <section className="services" aria-label="Services">
      {services.map((s) => (
        <article key={s.name} className="ascii">
          <h3>
            <span aria-hidden>{s.symbol}</span> {s.name}
          </h3>
          <p>{s.description}</p>
        </article>
      ))}
    </section>
  )
}

const icons: Record<string, string> = {
  Frontend: 'M0 1h10v7H6v1h2v1H2V9h2V8H0zM1 2v5h8V2z',
  Backend: 'M0 1h10v3H0zM1 2v1h2V2zM0 6h10v3H0zM1 7v1h2V7z',
  Frameworks: 'M1 1h3v3H1zM6 1h3v3H6zM1 6h3v3H1zM6 6h3v3H6z',
  Databases: 'M1 1h2V0h4v1h2v2H1zM1 4h8v2H1zM1 7h8v2H7v1H3V9H1z',
  CMS: 'M1 0h6v1h1v1h1v8H1zM3 3v1h4V3zM3 5v1h4V5zM3 7v1h3V7z',
  Tools: 'M6 0h1v3h3v1H9v1H6v1H5v1H4v1H3v1H2v1H0V8h1V7h1V6h1V5h1V2h1V1h1z',
}
export function Skills() {
  return (
    <section className="skill-list" aria-label="Skills">
      {Object.entries(skills).map(([group, items]) => (
        <article key={group} className="ascii">
          <h3>{group}</h3>
          {Object.entries(items).map(([name, value]) => (
            <div key={name} className="skill">
              <svg viewBox="0 0 10 10" shapeRendering="crispEdges" aria-hidden>
                <path fillRule="evenodd" fill="currentColor" d={icons[group]} />
              </svg>
              {name}
              <span
                className="meter"
                role="meter"
                aria-label={name}
                aria-valuenow={value}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <i style={{ width: value + '%' }} />
              </span>
              <span className="text-right">{value}%</span>
            </div>
          ))}
        </article>
      ))}
    </section>
  )
}

export function Timeline() {
  return (
    <section className="timeline ascii" aria-label="Work experience">
      <h3>Work timeline / Solar Hijri</h3>
      <p>{stats}</p>
      <ol>
        {experience.map(({ years, company, role }) => (
          <li key={company}>
            <div>
              <strong>@ {company}</strong>
              <p>{role}</p>
            </div>
            <span>{years}</span>
          </li>
        ))}
      </ol>
    </section>
  )
}
