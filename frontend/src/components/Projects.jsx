import { useMemo, useState } from 'react'
import { finePointer, reduceMotion, useReveal } from '../hooks.js'

// Pick a technology to see which projects use it. Shared by both project sections.
export function useTechFilter(projects) {
  const [tech, setTech] = useState(null)
  const all = useMemo(() => {
    const count = new Map()
    for (const p of projects) for (const c of p.chips) count.set(c, (count.get(c) ?? 0) + 1)
    return [...count.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
  }, [projects])
  const toggle = (c) => setTech((t) => (t === c ? null : c))
  return { tech, toggle, all }
}

export function TechBar({ filter }) {
  const { tech, toggle, all } = filter
  return (
    <div className="techbar" role="group" aria-label="Filter projects by technology">
      <span className="techbar-lbl">Filter by tech</span>
      {all.map(([c, n]) => (
        <button key={c} type="button" className={tech === c ? 'on' : ''} aria-pressed={tech === c} onClick={() => toggle(c)}>
          {c}
          {n > 1 && <small>{n}</small>}
        </button>
      ))}
      {tech && (
        <button type="button" className="clear" onClick={() => toggle(tech)}>
          Clear ✕
        </button>
      )}
    </div>
  )
}

export function ProjectCard({ p, flip, filter }) {
  const reveal = useReveal()
  const [demo, setDemo] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const dim = filter.tech && !p.chips.includes(filter.tech)

  const tilt = (e) => {
    if (!finePointer || reduceMotion) return
    const shot = e.currentTarget
    const r = shot.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    shot.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`
    shot.style.setProperty('--gx', `${(x + 0.5) * 100}%`)
    shot.style.setProperty('--gy', `${(y + 0.5) * 100}%`)
  }

  return (
    <article
      ref={reveal}
      className={`project${flip ? ' flip' : ''}${demo ? ' demo-on' : ''}${dim ? ' dim' : ''}`}
      id={p.id}
      style={{ '--accent': p.accent }}
    >
      <a className="shot" href={p.url} target="_blank" rel="noopener" onPointerMove={tilt} onPointerLeave={(e) => (e.currentTarget.style.transform = '')}>
        <span className="shot-bar" aria-hidden="true">
          <i></i>
          <i></i>
          <i></i>
          <span>{p.host}</span>
        </span>
        <img src={p.image} alt={p.alt} loading="lazy" />
      </a>
      {demo && (
        <div className="demo-frame">
          {!loaded && <p className="demo-wait">Waking up the demo server (free host: up to a minute)…</p>}
          <iframe src={p.demo} title={`${p.title}: live demo`} loading="lazy" allow="fullscreen" onLoad={() => setLoaded(true)} />
        </div>
      )}
      <div className="project-body">
        <p className="kicker">{p.kicker}</p>
        <h3>{p.title}</h3>
        <p className="pitch">{p.pitch}</p>
        <div className="proj-stats">
          {p.stats.map((s) => (
            <div key={s.b}>
              <b>{s.b}</b>
              <span>{s.s}</span>
            </div>
          ))}
        </div>
        <ul>
          {p.bullets.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
        <ul className="chips">
          {p.chips.map((c) => (
            <li key={c}>
              <button type="button" className={filter.tech === c ? 'on' : ''} aria-pressed={filter.tech === c} onClick={() => filter.toggle(c)} title={`Show projects that use ${c}`}>
                {c}
              </button>
            </li>
          ))}
        </ul>
        <div className="links">
          <button
            className="btn btn-small"
            type="button"
            onClick={() => {
              setDemo(!demo)
              setLoaded(false)
            }}
          >
            {demo ? 'Close demo' : 'Try it here'}
          </button>
          {p.links.map((l) => (
            <a key={l.href} className="btn btn-small btn-ghost" href={l.href} target="_blank" rel="noopener">
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </article>
  )
}

export function Projects({ projects, filter }) {
  const head = useReveal()
  const main = projects.filter((p) => p.group === 'main')
  return (
    <section id="projects" className="section">
      <div className="section-head" ref={head}>
        <p className="eyebrow">Projects</p>
        <h2>Built from what I saw on the robot floor</h2>
      </div>
      <TechBar filter={filter} />
      {filter.tech && <p className="filter-note">{countLine(projects, filter.tech)}</p>}
      {main.map((p, i) => (
        <ProjectCard key={p.id} p={p} flip={i % 2 === 1} filter={filter} />
      ))}
      <p className="note">The demos run on a free host: give them up to a minute to wake up.</p>
    </section>
  )
}

function countLine(projects, tech) {
  const hits = projects.filter((p) => p.chips.includes(tech)).map((p) => p.title)
  return `${tech}: used in ${hits.join(', ').replace(/, ([^,]*)$/, ' and $1')}.`
}

export function AdditionalProjects({ projects, filter }) {
  const head = useReveal()
  return (
    <section id="additional-projects" className="section">
      <div className="section-head" ref={head}>
        <p className="eyebrow">Additional projects</p>
        <h2>Beyond the robot floor</h2>
      </div>
      {projects
        .filter((p) => p.group === 'additional')
        .map((p) => (
          <ProjectCard key={p.id} p={p} filter={filter} />
        ))}
      <p className="note">A prototype built on invented sample visits. It holds no patient data.</p>
    </section>
  )
}
