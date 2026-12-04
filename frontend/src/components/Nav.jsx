import { useEffect, useMemo, useRef, useState } from 'react'
import { jumpTo } from '../hooks.js'

const LINKS = [
  ['play', 'Play'],
  ['projects', 'Projects'],
  ['ops-management', 'Ops'],
  ['experience', 'Experience'],
  ['skills', 'Skills'],
  ['additional-projects', 'Additional projects'],
  ['contact', 'Contact'],
]

export default function Nav({ data }) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(null)
  const [palette, setPalette] = useState(false)
  const bar = useRef(null)

  // Active section and reading progress.
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement
      const k = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)
      if (bar.current) bar.current.style.transform = `scaleX(${k})`
      let current = null
      for (const [id] of LINKS) {
        const s = document.getElementById(id)
        if (s && s.getBoundingClientRect().top < window.innerHeight * 0.35) current = id
      }
      setActive(current)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close the phone menu on Escape or a click outside; open the jump palette with / or Ctrl+K.
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
      const typing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName)
      if ((e.key === 'k' && (e.ctrlKey || e.metaKey)) || (e.key === '/' && !typing)) {
        e.preventDefault()
        setPalette(true)
      }
    }
    const onClick = (e) => {
      if (!e.target.closest('.nav')) setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('click', onClick)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('click', onClick)
    }
  }, [])

  return (
    <>
      <header className="nav">
        <a className="brand" href="#top" aria-label="Back to top">
          <span className="brand-mark">TH</span>
          <span className="brand-name">Timothy Herrera</span>
        </a>
        <button
          className="menu-btn"
          type="button"
          aria-expanded={open}
          aria-controls="site-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
        <nav id="site-nav" className={open ? 'open' : ''} onClick={(e) => e.target.closest('a') && setOpen(false)}>
          {LINKS.map(([id, label]) => (
            <a key={id} href={`#${id}`} className={active === id ? 'active' : ''}>
              {label}
            </a>
          ))}
          <button className="kbd-btn" type="button" onClick={() => setPalette(true)} title="Jump to anything (/ or Ctrl+K)">
            <kbd>/</kbd> Jump
          </button>
          <a className="btn btn-small" href={data.profile.resume} target="_blank" rel="noopener">
            Resume
          </a>
        </nav>
        <div className="progress" ref={bar}></div>
      </header>
      {palette && <Palette data={data} onClose={() => setPalette(false)} />}
    </>
  )
}

// A tiny command palette: type to find a section, project, skill or role and jump to it.
function Palette({ data, onClose }) {
  const [q, setQ] = useState('')
  const [i, setI] = useState(0)
  const items = useMemo(() => {
    const all = [
      ...LINKS.map(([id, label]) => ({ id, label, kind: 'Section' })),
      { id: 'shift-sim', label: 'Shift coverage simulator', kind: 'Try it' },
      { id: 'play', label: 'Fold-Off and Jenga mini games', kind: 'Try it' },
      { id: 'resume', label: 'Resume (PDF)', kind: 'Section', extra: 'cv download' },
      ...data.projects.map((p) => ({ id: p.id, label: p.title, kind: 'Project', extra: p.chips.join(' ') })),
      ...data.opsCaps.map((c, n) => ({ id: `cap-${n}`, label: c.title, kind: 'Ops', extra: c.lede })),
      ...data.experience.map((e, n) => ({ id: `role-${n}`, label: e.title, kind: 'Role', extra: e.org })),
      ...data.skills.map((s, n) => ({ id: `skill-${n}`, label: s.title, kind: 'Skill', extra: s.text })),
    ]
    const words = q.toLowerCase().split(/\s+/).filter(Boolean)
    return all.filter((it) => words.every((w) => `${it.label} ${it.kind} ${it.extra ?? ''}`.toLowerCase().includes(w))).slice(0, 9)
  }, [q, data])

  const go = (it) => {
    onClose()
    if (!it) return
    // Ops cards and roles open themselves when targeted.
    window.dispatchEvent(new CustomEvent('portfolio:open', { detail: it.id }))
    setTimeout(() => jumpTo(it.id), 30)
  }

  return (
    <div className="palette-back" onMouseDown={onClose}>
      <div className="palette" role="dialog" aria-label="Jump to" onMouseDown={(e) => e.stopPropagation()}>
        <input
          autoFocus
          placeholder="Jump to… try “python”, “safety” or “towel”"
          value={q}
          onChange={(e) => {
            setQ(e.target.value)
            setI(0)
          }}
          onKeyDown={(e) => {
            if (e.key === 'ArrowDown') setI((i + 1) % Math.max(1, items.length))
            else if (e.key === 'ArrowUp') setI((i - 1 + items.length) % Math.max(1, items.length))
            else if (e.key === 'Enter') go(items[i])
            else if (e.key === 'Escape') onClose()
            else return
            e.preventDefault()
          }}
        />
        <ul>
          {items.map((it, n) => (
            <li key={`${it.kind}-${it.id}-${it.label}`}>
              <button type="button" className={n === i ? 'on' : ''} onMouseEnter={() => setI(n)} onClick={() => go(it)}>
                <span className="pk">{it.kind}</span>
                {it.label}
              </button>
            </li>
          ))}
          {!items.length && <li className="none">Nothing matches.</li>}
        </ul>
      </div>
    </div>
  )
}
