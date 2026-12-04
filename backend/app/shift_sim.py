"""Shift coverage simulator.

A minute-by-minute model of one 8-hour data-collection shift. Every working robot needs
one operator at the controls. Operators take two 15-minute breaks and a 30-minute lunch.
Some robots may be down for the whole shift.

The question it answers is the one a shift lead faces every day: with the people and
robots I have today, how much robot time do I lose to breaks, and does staggering the
breaks get it back?

Break plans:
  together   everyone breaks at the same time (the default when nobody plans it)
  staggered  breaks run one after another, so spare operators cover the robots
"""

from __future__ import annotations

from dataclasses import asdict, dataclass

SHIFT_MIN = 480
BUCKET_MIN = 30
EPISODES_PER_ROBOT_HOUR = 12  # assumed task rate, used only to express output in episodes

# (start minute when everyone breaks together, length in minutes)
BREAKS = [(120, 15), (240, 30), (360, 15)]

LIMITS = {"operators": (1, 12), "robots": (1, 10)}
PLANS = ("together", "staggered")


@dataclass
class ShiftResult:
    operators: int
    robots: int
    robots_down: int
    plan: str
    working_robots: int
    spare_operators: int
    uptime_pct: float  # running minutes / minutes the working robots could have run
    plan_pct: float  # running minutes / minutes all planned robots would run
    idle_robot_min: int  # working robot minutes with nobody at the controls
    episodes: int
    max_robots_idle: int  # worst moment: working robots standing still at once
    timeline: list[int]  # robots running, averaged per 30-minute bucket (x10, integer)


def _on_break(minute: int, operators: int, plan: str) -> int:
    """How many operators are on break at this minute."""
    out = 0
    for start, length in BREAKS:
        if plan == "together":
            if start <= minute < start + length:
                out += operators
        else:
            # One after another, centered on the usual break time.
            first = start - (operators * length) // 2
            for i in range(operators):
                s = first + i * length
                if s <= minute < s + length:
                    out += 1
    return out


def simulate(operators: int, robots: int, robots_down: int, plan: str) -> ShiftResult:
    lo, hi = LIMITS["operators"]
    if not lo <= operators <= hi:
        raise ValueError(f"operators must be {lo}-{hi}")
    lo, hi = LIMITS["robots"]
    if not lo <= robots <= hi:
        raise ValueError(f"robots must be {lo}-{hi}")
    if not 0 <= robots_down <= robots:
        raise ValueError("robots_down must be between 0 and robots")
    if plan not in PLANS:
        raise ValueError(f"plan must be one of {PLANS}")

    working = robots - robots_down
    running_total = 0
    idle_total = 0
    worst_idle = 0
    buckets = [0] * (SHIFT_MIN // BUCKET_MIN)
    for m in range(SHIFT_MIN):
        present = operators - _on_break(m, operators, plan)
        running = min(working, max(0, present))
        running_total += running
        idle = min(working, operators) - running
        idle_total += idle
        worst_idle = max(worst_idle, idle)
        buckets[m // BUCKET_MIN] += running

    possible = min(working, operators) * SHIFT_MIN
    planned = min(robots, operators) * SHIFT_MIN
    return ShiftResult(
        operators=operators,
        robots=robots,
        robots_down=robots_down,
        plan=plan,
        working_robots=working,
        spare_operators=max(0, operators - working),
        uptime_pct=round(100 * running_total / possible, 1) if possible else 0.0,
        plan_pct=round(100 * running_total / planned, 1) if planned else 0.0,
        idle_robot_min=idle_total,
        episodes=round(running_total / 60 * EPISODES_PER_ROBOT_HOUR),
        max_robots_idle=worst_idle,
        timeline=[round(10 * b / BUCKET_MIN) for b in buckets],
    )


def as_dict(r: ShiftResult) -> dict:
    return asdict(r)


def all_results() -> dict[str, dict]:
    """Every input combination, keyed "operators-robots-down-plan" (for the static site)."""
    out = {}
    for o in range(LIMITS["operators"][0], LIMITS["operators"][1] + 1):
        for r in range(LIMITS["robots"][0], LIMITS["robots"][1] + 1):
            for d in range(0, r + 1):
                for p in PLANS:
                    res = as_dict(simulate(o, r, d, p))
                    # Inputs are in the key; drop them to keep the file small.
                    for k in ("operators", "robots", "robots_down", "plan"):
                        res.pop(k)
                    out[f"{o}-{r}-{d}-{p}"] = res
    return out
