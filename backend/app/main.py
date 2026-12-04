"""Portfolio API and web server.

    uvicorn backend.app.main:app --reload

Serves the portfolio content and the shift coverage simulator under /api, and the built
React app (frontend/dist) at /.
"""

from pathlib import Path

from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from . import shift_sim
from .content import content

app = FastAPI(title="Timothy Herrera · Portfolio API", version="1.0.0")

# The GitHub Pages copy of the site calls this API from another origin.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["https://timhfleet.github.io", "http://localhost:5173", "http://127.0.0.1:5173"],
    allow_methods=["GET"],
    allow_headers=["*"],
)


@app.get("/api/health")
def health() -> dict:
    return {"ok": True}


@app.get("/api/content")
def get_content() -> dict:
    return content()


@app.get("/api/shift-sim")
def get_shift_sim(
    operators: int = Query(7, ge=1, le=12),
    robots: int = Query(7, ge=1, le=10),
    robots_down: int = Query(0, ge=0, le=10),
    plan: str = Query("staggered", pattern="^(together|staggered)$"),
) -> dict:
    try:
        return shift_sim.as_dict(shift_sim.simulate(operators, robots, robots_down, plan))
    except ValueError as e:
        raise HTTPException(status_code=422, detail=str(e)) from e


DIST = Path(__file__).resolve().parents[2] / "frontend" / "dist"
if DIST.is_dir():
    app.mount("/", StaticFiles(directory=DIST, html=True), name="site")
