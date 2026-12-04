import { useEffect, useRef, useState } from 'react'
import { reduceMotion, useReveal } from '../hooks.js'
import Icon from './Icon.jsx'
import ShiftSim from './ShiftSim.jsx'

export default function Ops({ steps, caps }) {
  const head = useReveal()
  return (
    <section id="ops-management" className="section ops">
      <div className="section-head" ref={head}>
        <p className="eyebrow">Ops management</p>
        <h2>Ops Management Capabilities</h2>
        <p className="section-sub">
          What I do on a robot data collection floor. As Operations Coordinator &amp; Shift Supervisor at The Bot Company, I ran day-to-day floor
          operations for the data collection team: the people, the robots, the data, and everything that keeps them working together.
        </p>
      </div>

      <h3 className="ops-sub">How I run a shift</h3>
      <ShiftStepper steps={steps} />

      <ShiftSim />

      <h3 className="ops-sub">What I own on the floor</h3>
      <CapExplorer caps={caps} />
    </section>
  )
}

// Five steps of a shift. Click a step, use the arrow keys, or press play to walk through it.
function ShiftStepper({ steps }) {
  const [on, setOn] = useState(0)
  const [playing, setPlaying] = useState(false)
  const ref = useReveal()

  useEffect(() => {
    if (!playing) return
    const t = setInterval(() => setOn((n) => (n + 1) % steps.length), 2600)
    return () => clearInterval(t)
  }, [playing, steps.length])

  const s = steps[on]
  return (
    <div className="stepper" ref={ref}>
      <ol className="ops-shift" role="tablist" aria-label="Steps of a shift">
        {steps.map((st, i) => (
          <li key={st.title} className={i === on ? 'on' : i < on ? 'done' : ''}>
            <button
              type="button"
              role="tab"
              aria-selected={i === on}
              onClick={() => {
                setOn(i)
                setPlaying(false)
              }}
              onKeyDown={(e) => {
                if (e.key === 'ArrowRight') setOn((on + 1) % steps.length)
                if (e.key === 'ArrowLeft') setOn((on - 1 + steps.length) % steps.length)
              }}
            >
              <div className="ops-dot">{i + 1}</div>
              <h3>{st.title}</h3>
            </button>
          </li>
        ))}
        <li className="stepper-fill" style={{ '--k': on / (steps.length - 1) }} aria-hidden="true" role="presentation"></li>
      </ol>
      <div className="step-panel" role="tabpanel" key={on}>
        <div>
          <p className="step-n">
            Step {on + 1} of {steps.length}
          </p>
          <h4>{s.title}</h4>
          <p>{s.text}</p>
        </div>
        <ul className="step-checks">
          {s.checks.map((c, i) => (
            <li key={c} style={{ '--i': i }}>
              {c}
            </li>
          ))}
        </ul>
        <button type="button" className="step-play" onClick={() => setPlaying(!playing)} aria-label={playing ? 'Pause walkthrough' : 'Play walkthrough'}>
          <Icon name={playing ? 'pause' : 'play'} />
          {playing ? 'Pause' : 'Play the shift'}
        </button>
      </div>
    </div>
  )
}

// Eight areas I own. A list on the left, details on the right; an accordion on phones.
function CapExplorer({ caps }) {
  const [on, setOn] = useState(0)
  const ref = useReveal()
  const panel = useRef(null)

  // The jump palette can open a capability directly.
  useEffect(() => {
    const open = (e) => {
      const m = /^cap-(\d+)$/.exec(e.detail)
      if (m) setOn(+m[1])
    }
    window.addEventListener('portfolio:open', open)
    return () => window.removeEventListener('portfolio:open', open)
  }, [])

  const pick = (i) => {
    setOn(i)
    if (window.matchMedia('(max-width: 760px)').matches) {
      setTimeout(() => document.getElementById(`cap-${i}`)?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'nearest' }), 20)
    }
  }

  return (
    <div className="caps" ref={ref}>
      <ul className="caps-list" role="tablist" aria-label="What I own on the floor" aria-orientation="vertical">
        {caps.map((c, i) => (
          <li key={c.title} id={`cap-${i}`}>
            <button
              type="button"
              role="tab"
              aria-selected={on === i}
              className={on === i ? 'on' : ''}
              onClick={() => pick(i)}
              onKeyDown={(e) => {
                if (e.key === 'ArrowDown') pick((on + 1) % caps.length)
                if (e.key === 'ArrowUp') pick((on - 1 + caps.length) % caps.length)
              }}
            >
              <span className="ops-icon">
                <Icon name={c.icon} />
              </span>
              <span className="cl-text">
                <span className="ops-num">{String(i + 1).padStart(2, '0')}</span>
                {c.title}
              </span>
            </button>
            {on === i && <CapDetail c={c} i={i} mobile />}
          </li>
        ))}
      </ul>
      <div className="caps-panel" ref={panel} role="tabpanel" key={on}>
        <CapDetail c={caps[on]} i={on} />
      </div>
    </div>
  )
}

function CapDetail({ c, i, mobile }) {
  return (
    <article className={`ops-cap cap-detail${mobile ? ' cap-mobile' : ''}`} style={{ '--tone': ['#22d3ee', '#a78bfa', '#fb923c'][i % 3] }}>
      <div className="ops-cap-head">
        <div className="ops-icon">
          <Icon name={c.icon} />
        </div>
        <h3>
          <span className="ops-num">{String(i + 1).padStart(2, '0')}</span>
          {c.title}
        </h3>
      </div>
      <p className="ops-lede">{c.lede}</p>
      <ul>
        {c.items.map((it) => (
          <li key={it}>{it}</li>
        ))}
      </ul>
      <div className="ops-floor">
        <b>On the floor</b>
        {c.floor}
      </div>
    </article>
  )
}
