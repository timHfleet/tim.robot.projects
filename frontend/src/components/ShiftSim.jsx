import { useEffect, useRef, useState } from 'react'

// The shift coverage simulator. The model lives in Python (backend/app/shift_sim.py).
// When the FastAPI server is reachable, each change is computed live by /api/shift-sim.
// On the static GitHub Pages copy, it reads the same Python results, precomputed at build time.
const API = import.meta.env.VITE_API_URL ?? ''

let tablePromise = null
const loadTable = () => (tablePromise ??= import('../data/shift-sim.json').then((m) => m.default))

// GitHub Pages has no server behind it, so don't wait on a health check there.
let apiUp = !API && location.hostname.endsWith('github.io') ? false : null // null: not checked yet
async function checkApi() {
  if (apiUp !== null) return apiUp
  try {
    const ctrl = new AbortController()
    const t = setTimeout(() => ctrl.abort(), 2500)
    const r = await fetch(`${API}/api/health`, { signal: ctrl.signal })
    clearTimeout(t)
    apiUp = r.ok && (await r.json()).ok === true
  } catch {
    apiUp = false
  }
  return apiUp
}

async function run(inputs) {
  const { operators, robots, down, plan } = inputs
  if (await checkApi()) {
    const qs = new URLSearchParams({ operators, robots, robots_down: down, plan })
    const r = await fetch(`${API}/api/shift-sim?${qs}`)
    if (r.ok) return { ...(await r.json()), source: 'live' }
  }
  const table = await loadTable()
  return { ...table[`${operators}-${robots}-${down}-${plan}`], source: 'table' }
}

const PRESETS = [
  { label: 'Normal day', operators: 7, robots: 7, down: 0 },
  { label: '4 robots down', operators: 7, robots: 7, down: 4 },
  { label: 'Short-staffed', operators: 4, robots: 7, down: 0 },
]

export default function ShiftSim() {
  const [inputs, setInputs] = useState({ operators: 7, robots: 7, down: 4 })
  const [res, setRes] = useState({})
  const seq = useRef(0)

  useEffect(() => {
    const n = ++seq.current
    const t = setTimeout(async () => {
      const [together, staggered] = await Promise.all([run({ ...inputs, plan: 'together' }), run({ ...inputs, plan: 'staggered' })])
      if (n === seq.current) setRes({ together, staggered })
    }, 60)
    return () => clearTimeout(t)
  }, [inputs])

  const set = (k) => (e) => {
    const v = +e.target.value
    setInputs((s) => {
      const next = { ...s, [k]: v }
      if (next.down > next.robots) next.down = next.robots
      return next
    })
  }

  const { together: a, staggered: b } = res
  const saved = a && b ? a.idle_robot_min - b.idle_robot_min : 0

  return (
    <div className="sim" id="shift-sim">
      <div className="sim-head">
        <div>
          <p className="sim-kicker">Try it · Shift coverage simulator</p>
          <h3>Breaks are where robot time goes missing</h3>
          <p className="sim-sub">
            One 8-hour shift. Every running robot needs an operator at the controls, and each operator takes two 15-minute breaks and a
            30-minute lunch. Set today's floor and compare everyone breaking together with staggered breaks.
          </p>
        </div>
        <div className="sim-presets" role="group" aria-label="Scenarios">
          {PRESETS.map((p) => (
            <button
              key={p.label}
              type="button"
              className={inputs.operators === p.operators && inputs.robots === p.robots && inputs.down === p.down ? 'on' : ''}
              onClick={() => setInputs({ operators: p.operators, robots: p.robots, down: p.down })}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <div className="sim-grid">
        <div className="sim-controls">
          <Slider label="Operators on shift" value={inputs.operators} min={1} max={12} onChange={set('operators')} />
          <Slider label="Robots on the floor" value={inputs.robots} min={1} max={10} onChange={set('robots')} />
          <Slider label="Robots down today" value={inputs.down} min={0} max={inputs.robots} onChange={set('down')} tone="warn" />
          <FloorMap inputs={inputs} />
        </div>

        <div className="sim-out">
          <PlanCard title="Everyone breaks together" r={a} tone="bad" />
          <PlanCard title="Staggered breaks" r={b} tone="good" />
          <p className="sim-verdict" aria-live="polite">
            {!a || !b
              ? 'Running the shift…'
              : saved > 0
                ? `Staggering saves ${saved} robot-minutes (${((saved / 60) * 12).toFixed(0)} more episodes at 12 an hour). ${b.spare_operators} spare operator${b.spare_operators === 1 ? '' : 's'} cover${b.spare_operators === 1 ? 's' : ''} the robots during breaks.`
                : b.working_robots === 0
                  ? 'Every robot is down: the shift goes to repairs, resets and data QA.'
                  : 'No spare operators, so every break stops a robot either way. Staggering only helps when you have more people than running robots.'}
          </p>
          {b && (
            <p className="sim-src">
              {b.source === 'live' ? (
                <>
                  <span className="live-dot"></span> Computed live by the Python API (FastAPI)
                </>
              ) : (
                <>Computed by the Python model at build time (static copy of the site)</>
              )}
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

function Slider({ label, value, min, max, onChange, tone }) {
  return (
    <label className={`sim-slider ${tone ?? ''}`}>
      <span>
        {label}
        <b>{value}</b>
      </span>
      <input type="range" min={min} max={max} value={value} onChange={onChange} style={{ '--p': `${max === min ? 0 : ((value - min) / (max - min)) * 100}%` }} />
    </label>
  )
}

function FloorMap({ inputs }) {
  const { operators, robots, down } = inputs
  const working = robots - down
  return (
    <div className="floor-map" aria-label={`${working} robots working, ${down} down, ${operators} operators`}>
      <div className="fm-row">
        {Array.from({ length: robots }, (_, i) => (
          <span key={i} className={`fm-robot ${i < working ? (i < operators ? 'run' : 'wait') : 'down'}`} title={i < working ? (i < operators ? 'Running' : 'No operator') : 'Down'}>
            <i></i>
          </span>
        ))}
      </div>
      <div className="fm-row">
        {Array.from({ length: operators }, (_, i) => (
          <span key={i} className={`fm-op ${i < working ? 'on' : 'spare'}`} title={i < working ? 'At a robot' : 'Spare: covers breaks, QA, resets'}></span>
        ))}
      </div>
      <p className="fm-legend">
        <span className="run">running</span>
        <span className="down">down</span>
        <span className="spare">spare operator</span>
      </p>
    </div>
  )
}

function PlanCard({ title, r, tone }) {
  if (!r) return <div className={`plan-card ${tone} loading`}>{title}</div>
  const max = Math.max(1, ...r.timeline)
  return (
    <div className={`plan-card ${tone}`}>
      <div className="pc-top">
        <h4>{title}</h4>
        <span className="pc-pct">
          {r.uptime_pct}
          <small>% robot uptime</small>
        </span>
      </div>
      <div className="pc-meter">
        <i style={{ width: `${r.uptime_pct}%` }}></i>
      </div>
      <svg className="pc-chart" viewBox="0 0 160 40" preserveAspectRatio="none" role="img" aria-label="Robots running across the shift, in 30-minute blocks">
        {r.timeline.map((v, i) => {
          const h = (v / max) * 36
          return <rect key={i} x={i * 10 + 1} y={40 - h} width="8" height={h} rx="1.5" className={v < max ? 'dip' : ''} />
        })}
      </svg>
      <div className="pc-axis">
        <span>Start</span>
        <span>Lunch</span>
        <span>End</span>
      </div>
      <dl>
        <div>
          <dt>Idle robot-min</dt>
          <dd>{r.idle_robot_min}</dd>
        </div>
        <div>
          <dt>Most idle at once</dt>
          <dd>{r.max_robots_idle}</dd>
        </div>
        <div>
          <dt>Episodes</dt>
          <dd>{r.episodes}</dd>
        </div>
      </dl>
    </div>
  )
}
