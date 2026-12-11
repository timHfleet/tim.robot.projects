# Timothy Herrera · Portfolio

Personal portfolio: robotics operations experience and the projects I built.

**Live:** https://timhfleet.github.io/tim.robot.projects/

- [Robot Simulator](https://robot-2arms-sim.onrender.com) ([code](https://github.com/timHfleet/robot-simulation))
- [Robot Fleet Ops Metrics](https://robot-fleet-ops.onrender.com) ([code](https://github.com/timHfleet/robot-fleet-ops))
- [Robot Fleet Tickets](https://timhfleet.github.io/robot-fleet-tickets/) ([code](https://github.com/timHfleet/robot-fleet-tickets)): repair-ticket tracker with a robots page, fleet health and reports

Additional projects:

- [Superbill Assist](https://timhfleet.github.io/superbill-assist/) ([live app](https://superbill-assist.onrender.com), [code](https://github.com/timHfleet/superbill-assist)): medical coding assistant that flags claim-denial gaps during the visit

## How it's built

A React frontend (Vite) and a Python backend (FastAPI).

```
backend/
  app/content.py      everything the site says, in one place
  app/shift_sim.py    shift coverage simulator: robot time lost to breaks, together vs. staggered
  app/main.py         FastAPI: /api/content, /api/shift-sim, and the built site at /
  export_static.py    writes content + every simulator result to JSON for the static build
  tests/              pytest
frontend/
  src/components/     React sections: hero, games, projects, ops, experience, skills, contact
  src/engines/        canvas and three.js engines: 3D robot, fleet console, Fold-Off, Jenga
  public/assets/      images, robot model, resume
```

Interactive pieces: the 3D robot, two mini games, a live fleet console, a shift coverage
simulator (Python), a step-through of how I run a shift, a capabilities explorer, a tech
filter for projects, expandable roles, skills that link to where I used them, and a jump
palette (press `/` or Ctrl+K).

**Hosting.** GitHub Pages serves a static build (`.github/workflows/pages.yml`): Python runs
the tests and precomputes every simulator result, then Vite builds the site. Render runs the
full FastAPI app (`render.yaml`), where the simulator is computed live.

## Run locally

```bash
python -m venv .venv
.venv/Scripts/pip install -r backend/requirements.txt -r backend/requirements-dev.txt   # Windows
python -m backend.export_static                    # after editing backend/app/content.py
python -m pytest

cd frontend && npm install && npm run build && cd ..
uvicorn backend.app.main:app --reload              # http://127.0.0.1:8000
```

For frontend work with hot reload, run `uvicorn backend.app.main:app` and `npm run dev`
in `frontend/` (http://localhost:5173, which proxies `/api` to the Python server).
