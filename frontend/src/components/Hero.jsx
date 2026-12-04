import { useEffect, useRef } from 'react'

// The hero keeps its original markup: the three.js robot (engines/hero3d.js) and the fleet
// console (engines/console.js) find their elements by id once React has rendered them.
export default function Hero({ profile }) {
  const stage = useRef(null)
  useEffect(() => {
    import('../engines/console.js')
    import('../engines/hero3d.js')
    // If the 3D robot can't load (old browser, slow network), show its screenshot instead.
    const t = setTimeout(() => {
      if (!window.__hero3dStarted) stage.current?.classList.add('no-webgl')
    }, 9000)
    return () => clearTimeout(t)
  }, [])

  return (
    <section className="hero2" aria-labelledby="hero-title">
      <div className="sky" aria-hidden="true">
        <canvas id="stars"></canvas>
        <div className="beam">
          <span className="beam-core"></span>
          <span className="beam-glow"></span>
        </div>
        <div className="horizon"></div>
        <div className="floor-grid"></div>
      </div>

      <div className="hero2-text">
        <a className="pill" href="#projects">
          <span className="pill-dot"></span>AI robotics · fleet ops · simulation<span className="pill-arrow">→</span>
        </a>
        <h1 id="hero-title">
          I keep robots running.
          <br />
          <span className="grad">I build the AI tools that help.</span>
        </h1>
        <p className="lead">
          I kept a <b>150-robot humanoid fleet</b> deploy-ready at an AI robotics startup in San Francisco. Now I build what I wished I'd had on
          the floor: fleet dashboards and robot simulators.
        </p>
        <div className="cta">
          <a className="btn btn-glow" href="#projects">
            See my projects
          </a>
          <a className="btn btn-ghost" href={profile.resume} download="Timothy_Herrera_Resume.pdf">
            Download resume
          </a>
          <a className="btn btn-ghost" href="#shift-sim">
            Run a shift
          </a>
        </div>
      </div>

      <figure className="robot-stage" ref={stage}>
        <canvas
          id="robot3d"
          aria-label="My two-armed mobile robot, rendered live in 3D. It turns to follow your cursor; press Say hi and it waves."
        ></canvas>
        <div className="boot" id="robot-boot" aria-hidden="true">
          <span>Loading model…</span>
        </div>
        <div className="callouts" id="robot-callouts" aria-hidden="true">
          <span className="callout" data-node="head_tilt" data-side="L">
            <b>Head camera</b>perception
          </span>
          <span className="callout" data-node="R_j3" data-side="L">
            <b>7-DoF arm</b>inverse kinematics
          </span>
          <span className="callout" data-node="L_j6" data-side="R">
            <b>Wrist camera</b>grasp view
          </span>
          <span className="callout" data-node="baseCam_front" data-side="L">
            <b>4 base cameras</b>collision gauge
          </span>
          <span className="callout" data-node="carriage" data-side="R">
            <b>Torso lift</b>rides the column
          </span>
        </div>
        <div className="stage-ui">
          <span className="stage-tag">
            <span className="live-dot"></span>HMN-2 · two-arm mobile manipulator
          </span>
          <button className="stage-btn" id="robot-wave" type="button">
            Say hi
          </button>
        </div>
        <figcaption className="sr-only">
          The same robot model that runs in my Robot Simulator, exported from the simulator and rendered here with three.js.
        </figcaption>
      </figure>

      <div className="who who-row">
        <img className="avatar" src="assets/profile.png" alt={profile.name} width="56" height="56" />
        <div>
          <p className="who-name">{profile.name}</p>
          <p className="who-role">{profile.role}</p>
        </div>
        <ul className="socials">
          <li>
            <a href={profile.linkedin} target="_blank" rel="noopener">
              LinkedIn
            </a>
          </li>
          <li>
            <a href={profile.github} target="_blank" rel="noopener">
              GitHub
            </a>
          </li>
          <li>
            <a href={`mailto:${profile.email}`}>Email</a>
          </li>
        </ul>
      </div>

      <div className="console-wrap">
        <div className="console" id="console">
          <div className="console-bar">
            <span className="dots">
              <i></i>
              <i></i>
              <i></i>
            </span>
            <span className="console-title">fleet-console · floor 2</span>
            <span className="console-sim">simulated data</span>
          </div>
          <div className="console-body">
            <div className="kpis">
              <div>
                <span className="k-lbl">Robots online</span>
                <span className="k-val" data-kpi="online">
                  147<small>/150</small>
                </span>
              </div>
              <div>
                <span className="k-lbl">Tasks today</span>
                <span className="k-val" data-kpi="tasks">
                  1,284
                </span>
              </div>
              <div>
                <span className="k-lbl">Avg battery</span>
                <span className="k-val" data-kpi="batt">
                  82%
                </span>
              </div>
              <div>
                <span className="k-lbl">Interventions</span>
                <span className="k-val" data-kpi="ints">
                  3
                </span>
              </div>
            </div>
            <div className="console-grid">
              <div className="panel">
                <p className="panel-h">Throughput · tasks / min</p>
                <canvas id="spark" height="120"></canvas>
              </div>
              <div className="panel">
                <p className="panel-h">Robots</p>
                <ul className="robots" id="robot-list">
                  {[
                    ['HMN-07', 'ok', 'Folding towels', 76],
                    ['HMN-12', 'ok', 'Loading dishwasher', 64],
                    ['HMN-23', 'warn', 'Firmware 4.2.1', 91],
                    ['HMN-31', 'idle', 'Charging', 22],
                    ['HMN-44', 'ok', 'Sorting blocks', 58],
                  ].map(([id, kind, task, b]) => (
                    <li key={id}>
                      <span className="rid">{id}</span>
                      <span className={`chip ${kind}`}>{task}</span>
                      <span className="bat">
                        <i style={{ '--b': `${b}%` }}></i>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="panel log-panel">
                <p className="panel-h">Event log</p>
                <ol className="log" id="log" aria-live="off"></ol>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
