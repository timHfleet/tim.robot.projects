from fastapi.testclient import TestClient

from backend.app import shift_sim
from backend.app.main import app

client = TestClient(app)


def test_health():
    assert client.get("/api/health").json() == {"ok": True}


def test_content_has_every_section():
    data = client.get("/api/content").json()
    for key in ("profile", "stats", "projects", "shiftSteps", "opsCaps", "experience", "skills"):
        assert data[key], key


def test_full_staff_staggered_breaks_keep_robots_running():
    # 7 operators on 3 working robots: 4 spare operators cover every break.
    r = shift_sim.simulate(7, 7, 4, "staggered")
    assert r.uptime_pct == 100.0
    assert r.idle_robot_min == 0


def test_breaks_together_stop_the_floor():
    r = shift_sim.simulate(7, 7, 4, "together")
    # 60 minutes of breaks with everyone out: 3 robots idle for 60 minutes each.
    assert r.idle_robot_min == 3 * 60
    assert r.uptime_pct == 87.5


def test_no_spare_operators_means_staggering_cannot_help():
    a = shift_sim.simulate(3, 3, 0, "together")
    b = shift_sim.simulate(3, 3, 0, "staggered")
    assert a.idle_robot_min == b.idle_robot_min


def test_api_validates_input():
    assert client.get("/api/shift-sim", params={"robots": 3, "robots_down": 5}).status_code == 422
    assert client.get("/api/shift-sim", params={"plan": "never"}).status_code == 422


def test_api_matches_static_table():
    table = shift_sim.all_results()
    live = client.get("/api/shift-sim", params={"operators": 5, "robots": 6, "robots_down": 2, "plan": "staggered"}).json()
    for k, v in table["5-6-2-staggered"].items():
        assert live[k] == v
