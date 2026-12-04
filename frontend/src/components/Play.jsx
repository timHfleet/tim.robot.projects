import { useEffect, useRef, useState } from 'react'
import { useCountUp, useReveal } from '../hooks.js'

export function Stats({ stats }) {
  return (
    <section className="stats" aria-label="Highlights">
      {stats.map((s, i) => (
        <Stat key={i} s={s} i={i} />
      ))}
    </section>
  )
}

function Stat({ s, i }) {
  const reveal = useReveal(i * 70)
  const [ref, value] = useCountUp(s.num)
  return (
    <div ref={reveal}>
      <span className="num" ref={ref}>
        {value}
        {s.suffix}
      </span>
      <span className="lbl">{s.label}</span>
    </div>
  )
}

// The two mini games keep their canvas engines (engines/fold.js and engines/jenga.js).
export function Play() {
  const [tab, setTab] = useState('fold')
  const head = useReveal()
  const tabs = useRef([])
  useEffect(() => {
    import('../engines/fold.js')
    import('../engines/jenga.js')
  }, [])
  useEffect(() => {
    // Jenga sizes itself on window resize; nudge it when it first becomes visible.
    if (tab === 'jenga') window.dispatchEvent(new Event('resize'))
  }, [tab])

  const select = (t) => {
    setTab(t)
    tabs.current[t]?.focus()
  }
  const onKey = (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') select(tab === 'fold' ? 'jenga' : 'fold')
  }

  return (
    <section className="section play" id="play">
      <div className="section-head" ref={head}>
        <p className="eyebrow">Play</p>
        <h2>Take HMN-2's arm for a spin.</h2>
        <p className="section-sub">
          Two mini games built on the robot up top. Fold-Off uses both arms to fold a towel, the task it runs in my simulator. Jenga uses one of its
          7-joint arms, flattened to 2D, with the same inverse kinematics.
        </p>
      </div>
      <div className="game-tabs" role="tablist" aria-label="Mini games" onKeyDown={onKey}>
        <button
          type="button"
          role="tab"
          id="tab-fold"
          ref={(el) => (tabs.current.fold = el)}
          aria-controls="game-fold"
          aria-selected={tab === 'fold'}
          tabIndex={tab === 'fold' ? 0 : -1}
          onClick={() => select('fold')}
        >
          Fold-Off <span className="tab-new">new</span>
        </button>
        <button
          type="button"
          role="tab"
          id="tab-jenga"
          ref={(el) => (tabs.current.jenga = el)}
          aria-controls="game-jenga"
          aria-selected={tab === 'jenga'}
          tabIndex={tab === 'jenga' ? 0 : -1}
          onClick={() => select('jenga')}
        >
          Jenga
        </button>
      </div>
      <figure className="hero-arm play-arm" id="game-jenga" role="tabpanel" aria-labelledby="tab-jenga" hidden={tab !== 'jenga'}>
        <div className="arm-stage">
          <canvas id="arm" aria-label="A robot arm next to a Jenga tower. Hold the mouse on a block to pick it up, let go to drop it."></canvas>
          <div className="arm-ui">
            <span id="arm-status" className="arm-status" aria-live="polite">
              Hold the mouse on a block to pick it up.
            </span>
            <span id="arm-score" className="arm-score" aria-live="polite">
              Moved 0 · Best 0
            </span>
            <button id="arm-ik" className="arm-reset" type="button" aria-pressed="false">
              Show IK
            </button>
            <button id="arm-reset" className="arm-reset" type="button">
              Reset tower
            </button>
          </div>
        </div>
        <figcaption>
          Hold the mouse on a Jenga block: the arm reaches for it with the same inverse kinematics as my <a href="#arm-sim">simulator</a>. Drag to
          carry, let go to drop. Real physics: it balances or it falls.
        </figcaption>
      </figure>
      <figure className="hero-arm play-arm" id="game-fold" role="tabpanel" aria-labelledby="tab-fold" hidden={tab !== 'fold'}>
        <div className="arm-stage">
          <canvas
            id="fold"
            aria-label="A towel on a folding table, seen from above, with the robot's two arms. Click two points on the towel's edge, then drag to where to lay them down to fold it."
          ></canvas>
          <div className="arm-ui">
            <span id="fold-status" className="arm-status" aria-live="polite">
              Click the towel's edge to place the first gripper.
            </span>
            <span id="fold-score" className="arm-score" aria-live="off">
              Folds 0/2 · 0.0 s · Regrasps 0 · Best 0
            </span>
            <button id="fold-reset" className="arm-reset" type="button">
              New towel
            </button>
          </div>
        </div>
        <figcaption>
          Fold the towel into quarters in two folds. Click two points on its edge for the grippers, then drag to where they should lay the flap
          down: the fold line is halfway between. You score on neatness, then time; every missed grab costs a regrasp. Right-click lets go.
        </figcaption>
      </figure>
    </section>
  )
}
