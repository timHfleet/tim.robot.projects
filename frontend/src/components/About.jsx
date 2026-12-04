import { useEffect, useState } from 'react'
import { finePointer, jumpTo, useReveal } from '../hooks.js'
import Icon from './Icon.jsx'

// Experience: a timeline of roles. Each opens and closes; the current role starts open.
export function Experience({ roles }) {
  const head = useReveal()
  const [open, setOpen] = useState(() => new Set([0]))
  const toggle = (i) =>
    setOpen((s) => {
      const n = new Set(s)
      n.has(i) ? n.delete(i) : n.add(i)
      return n
    })

  useEffect(() => {
    const onOpen = (e) => {
      const m = /^role-(\d+)$/.exec(e.detail)
      if (m) setOpen((s) => new Set(s).add(+m[1]))
    }
    window.addEventListener('portfolio:open', onOpen)
    return () => window.removeEventListener('portfolio:open', onOpen)
  }, [])

  const all = open.size === roles.length
  return (
    <section id="experience" className="section">
      <div className="section-head" ref={head}>
        <p className="eyebrow">Experience</p>
        <h2>From the data desk to the robot floor</h2>
        <button type="button" className="expand-all" onClick={() => setOpen(all ? new Set() : new Set(roles.map((_, i) => i)))}>
          {all ? 'Collapse all' : 'Expand all'}
        </button>
      </div>
      <ol className="timeline">
        {roles.map((r, i) => (
          <Role key={r.title} r={r} i={i} open={open.has(i)} onToggle={() => toggle(i)} />
        ))}
      </ol>
    </section>
  )
}

function Role({ r, i, open, onToggle }) {
  const reveal = useReveal(i * 70)
  return (
    <li ref={reveal} id={`role-${i}`} className={`${r.earlier ? 'earlier' : ''}${open ? ' open' : ''}`}>
      <div className="when">{r.when}</div>
      <div className="what">
        <button type="button" className="role-toggle" aria-expanded={open} onClick={onToggle}>
          <span>
            <h3>{r.title}</h3>
            <p className="org">{r.org}</p>
          </span>
          <span className="chev" aria-hidden="true"></span>
        </button>
        {r.metrics.length > 0 && (
          <ul className="exp-metrics">
            {r.metrics.map(([b, t]) => (
              <li key={t}>
                <b>{b}</b> {t}
              </li>
            ))}
          </ul>
        )}
        <div className="role-body" hidden={!open}>
          {r.bullets.length > 0 && (
            <ul>
              {r.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          )}
          {r.roles && (
            <ul className="compact">
              {r.roles.map(([t, org, yrs]) => (
                <li key={t}>
                  <b>{t}</b> · {org} <span>{yrs}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </li>
  )
}

// Skills: click a card to see where on this page I used it, then jump there.
export function Skills({ skills }) {
  const head = useReveal()
  const [sel, setSel] = useState(null)
  useEffect(() => {
    const onOpen = (e) => {
      const m = /^skill-(\d+)$/.exec(e.detail)
      if (m) setSel(+m[1])
    }
    window.addEventListener('portfolio:open', onOpen)
    return () => window.removeEventListener('portfolio:open', onOpen)
  }, [])
  return (
    <section id="skills" className="section">
      <div className="section-head" ref={head}>
        <p className="eyebrow">Skills</p>
        <h2>What I bring</h2>
        <p className="section-sub">Click a skill to see where I used it.</p>
      </div>
      <div className="skills">
        {skills.map((s, i) => (
          <SkillCard key={s.title} s={s} i={i} on={sel === i} onPick={() => setSel(sel === i ? null : i)} />
        ))}
      </div>
    </section>
  )
}

function SkillCard({ s, i, on, onPick }) {
  const reveal = useReveal((i % 4) * 70)
  const glow = (e) => {
    if (!finePointer) return
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
  }
  const hasProof = s.evidence.length > 0
  return (
    <div ref={reveal} id={`skill-${i}`} className={`skill-card${s.wide ? ' skill-wide' : ''}${on ? ' on' : ''}${hasProof ? ' clickable' : ''}`} onPointerMove={glow}>
      <button type="button" className="skill-hit" aria-expanded={hasProof ? on : undefined} disabled={!hasProof} onClick={onPick}>
        <div className="skill-icon" aria-hidden="true">
          <Icon name={s.icon} />
        </div>
        <h3>{s.title}</h3>
        <p>{s.text}</p>
        {hasProof && <span className="skill-more">{on ? 'Hide' : 'See it in action'} →</span>}
      </button>
      {on && (
        <div className="proof">
          {s.evidence.map(([label, id]) => (
            <button key={label} type="button" onClick={() => jumpTo(id)}>
              {label}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

// The resume, readable on the page. Phones get the buttons only: most can't show a PDF inline.
export function Resume({ profile }) {
  const head = useReveal()
  const [open, setOpen] = useState(false)
  return (
    <section id="resume" className="section">
      <div className="section-head" ref={head}>
        <p className="eyebrow">Resume</p>
        <h2>Everything on paper</h2>
        <p className="section-sub">Updated December 2026.</p>
      </div>
      <div className="resume-card">
        <div className="resume-actions">
          <div className="resume-file">
            <span className="resume-ico" aria-hidden="true">PDF</span>
            <span>
              <b>Timothy_Herrera_Resume.pdf</b>
              <small>Robotics Operations Lead · San Francisco</small>
            </span>
          </div>
          <div className="links">
            <button type="button" className="btn btn-small resume-toggle" aria-expanded={open} onClick={() => setOpen(!open)}>
              {open ? 'Hide preview' : 'Preview here'}
            </button>
            <a className="btn btn-small btn-ghost" href={profile.resume} download="Timothy_Herrera_Resume.pdf">
              Download
            </a>
            <a className="btn btn-small btn-ghost" href={profile.resume} target="_blank" rel="noopener">
              Open in new tab
            </a>
          </div>
        </div>
        {open && <iframe className="resume-frame" src={`${profile.resume}#view=FitH`} title="Timothy Herrera's resume" />}
      </div>
    </section>
  )
}

export function Contact({ profile }) {
  const reveal = useReveal()
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }
  return (
    <section id="contact" className="contact" ref={reveal}>
      <img className="avatar avatar-lg" src="assets/profile.png" alt="" width="112" height="112" loading="lazy" />
      <h2>Let's talk robots.</h2>
      <p>I'm looking for robotics operations and fleet roles where I can keep robots running and build the tools that help teams do it.</p>
      <div className="cta">
        <a className="btn" href={`mailto:${profile.email}`}>
          Email me
        </a>
        <button type="button" className="btn btn-ghost" onClick={copy}>
          <Icon name="copy" className="btn-ico" />
          {copied ? 'Copied!' : 'Copy email'}
        </button>
        <a className="btn btn-ghost" href={profile.linkedin} target="_blank" rel="noopener">
          LinkedIn
        </a>
        <a className="btn btn-ghost" href={profile.resume} target="_blank" rel="noopener">
          Resume (PDF)
        </a>
      </div>
      <p className={`toast${copied ? ' show' : ''}`} role="status">
        {copied ? `${profile.email} copied to your clipboard` : ''}
      </p>
    </section>
  )
}
