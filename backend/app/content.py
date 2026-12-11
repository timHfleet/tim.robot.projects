"""Everything the portfolio says, in one place.

The React frontend renders this. The API serves it at /api/content, and
`python -m backend.export_static` writes it to frontend/src/data/content.json so the
static GitHub Pages build has the same content without a server.
"""

PROFILE = {
    "name": "Timothy Herrera",
    "role": "Robotics Operations Lead · San Francisco",
    "email": "timdayaherrera@gmail.com",
    "linkedin": "https://linkedin.com/in/timothy-herrera",
    "github": "https://github.com/timHfleet",
    "resume": "assets/Timothy_Herrera_Resume.pdf",
}

STATS = [
    {"num": 150, "suffix": "", "label": "humanoid robots kept firmware-current and deploy-ready"},
    {"num": 70, "suffix": "+", "label": "operators onboarded and trained"},
    {"num": 7, "suffix": " mo", "label": "from R&D Operator to Shift Supervisor"},
    {"num": 10, "suffix": "+ yrs", "label": "in data operations and QA before robotics"},
]

PROJECTS = [
    {
        "id": "arm-sim",
        "group": "main",
        "accent": "#22d3ee",
        "url": "https://robot-2arms-sim.onrender.com",
        "host": "robot-2arms-sim.onrender.com",
        "image": "assets/arm-sim.png",
        "alt": "Robot Simulator: a two-armed mobile robot holding a towel stretched out over a table, next to a basket of towels",
        "kicker": "Nov 2026 · Robotics software",
        "title": "Robot Simulator",
        "pitch": "A two-armed mobile robot with real-time physics that sorts blocks, loads a dishwasher and washer, and folds towels from a basket, live in the browser.",
        "stats": [
            {"b": "7-DOF", "s": "inverse kinematics per arm"},
            {"b": "~1,800", "s": "particle cloth simulation"},
            {"b": "15", "s": "automated MuJoCo model checks"},
        ],
        "bullets": [
            "A wheeled robot with a lift, rotating waist and two 7-joint arms: 7-DOF inverse kinematics, smooth trajectories and collision avoidance.",
            "Real physics, not glued grasps: Rapier rigid bodies for every item and a custom ~1,800-particle cloth simulation with self-collision and friction.",
            "Towel folding modeled on commercial folding robots: pick a crumpled towel from a basket, catch a corner in mid-air, fling it flat, fold it twice and stack it, with head and wrist cameras. Four base cameras gauge the room on every side, so it slows before it reaches a table and stops short of a collision.",
            "The same robot also runs in MuJoCo, with MJCF/URDF models generated from its joint table and 15 automated model checks.",
        ],
        "chips": ["React", "TypeScript", "three.js", "Rapier", "Cloth simulation", "MuJoCo", "Python"],
        "demo": "https://robot-2arms-sim.onrender.com",
        "links": [
            {"label": "Open full screen", "href": "https://robot-2arms-sim.onrender.com"},
            {"label": "Code", "href": "https://github.com/timHfleet/robot-simulation"},
        ],
    },
    {
        "id": "fleet-ops",
        "group": "main",
        "accent": "#a78bfa",
        "url": "https://robot-fleet-ops.onrender.com",
        "host": "robot-fleet-ops.onrender.com",
        "image": "assets/fleet-ops.png",
        "alt": "Robot Fleet Ops dashboard: QA pass rate, usable episodes, fleet availability and a 30-day episodes chart",
        "kicker": "Nov 2026 · Operations software",
        "title": "Robot Fleet Ops Metrics",
        "pitch": "A 12-page operations dashboard for a robot data-collection fleet, built around the KPIs I ran a shift on.",
        "stats": [
            {"b": "12", "s": "dashboard pages"},
            {"b": "0–100", "s": "predictive maintenance score"},
            {"b": "20", "s": "backend functions ported to FastAPI"},
        ],
        "bullets": [
            "QA pass rate, goal attainment, availability, MTBF/MTTR, utilization, cost per usable episode and incidents, all in one place.",
            "An explainable predictive-maintenance score (0–100) that compares each robot's last 7 days with its own baseline and recommends an action.",
            "A shift handoff report (Slack-ready text or PDF) and a capacity planner for how many robots can go down before output slips.",
            "Click any KPI to see why it went up or down: the change is split into the robots, shifts, operators and rejection reasons behind it, plus a management report to send upward.",
        ],
        "chips": ["Python", "FastAPI", "SQL", "React", "TypeScript", "Docker"],
        "demo": "https://robot-fleet-ops.onrender.com",
        "links": [
            {"label": "Open full screen", "href": "https://robot-fleet-ops.onrender.com"},
            {"label": "Code", "href": "https://github.com/timHfleet/robot-fleet-ops"},
        ],
    },
    {
        "id": "fleet-tickets",
        "group": "main",
        "accent": "#f87171",
        "url": "https://timhfleet.github.io/robot-fleet-tickets/",
        "host": "timhfleet.github.io/robot-fleet-tickets",
        "image": "assets/fleet-tickets.png",
        "alt": "Robot fleet tickets: a board of repair tickets in To do, Assigned, In progress and Resolved columns, each with its robot and priority",
        "kicker": "Dec 2026 · Operations software",
        "title": "Robot Fleet Tickets",
        "pitch": "A repair-ticket tracker for a robot fleet: log a problem in seconds, move it across the board to fixed, and see every robot's status and ticket history.",
        "stats": [
            {"b": "5", "s": "views: board, list, robots, fleet health, reports"},
            {"b": "3 s", "s": "sync between teammates"},
            {"b": "Daily", "s": "scheduled job feeds new tickets"},
        ],
        "bullets": [
            "A ticket board built for a shift: a short create form (what's wrong, which robot, how urgent), one action button per card, and overdue flags against response targets.",
            "A robots page with each robot's status, time in that state, open tickets, average time to fix and full ticket history; fleet health shows who is in the shop or fixed and ready.",
            "Reports: problems by robot part on a robot diagram, tickets per robot, share fixed within target and created vs. resolved over two weeks.",
            "Python backend: Flask with a small REST API on SQLite locally or Postgres in production, a sign-in, version checks so a scheduled feed never overwrites a teammate's change, and a Render blueprint for one-click deploy.",
        ],
        "chips": ["Python", "Flask", "SQL", "Postgres", "JavaScript", "REST API", "Render"],
        "demo": "https://timhfleet.github.io/robot-fleet-tickets/",
        "links": [
            {"label": "Open full screen", "href": "https://timhfleet.github.io/robot-fleet-tickets/"},
            {"label": "Code", "href": "https://github.com/timHfleet/robot-fleet-tickets"},
        ],
    },
    {
        "id": "superbill-assist",
        "group": "additional",
        "accent": "#fb923c",
        "url": "https://timhfleet.github.io/superbill-assist/",
        "host": "superbill-assist.onrender.com",
        "image": "assets/superbill-assist.png",
        "alt": "Superbill Assist website: a visit transcript beside suggested billing codes, with an orange alert that the laceration length is missing",
        "kicker": "Dec 2026 · Healthcare software",
        "title": "Superbill Assist",
        "pitch": "A medical coding assistant that listens to a visit, drafts the ICD-10-CM and CPT codes, and flags the documentation gaps that get claims denied while the provider can still answer.",
        "stats": [
            {"b": "ICD-10 + CPT", "s": "codes, each linked to its evidence"},
            {"b": "60", "s": "automated tests"},
            {"b": "15 min", "s": "idle sign-out, with an audit log"},
        ],
        "bullets": [
            "A rule-based coding engine in Python: E/M level by 2021 medical decision-making or time, and every code linked to the sentence that supports it.",
            "Catches a missing side, length or specificity and drafts a one-line query for the provider. One answer updates the note and the codes.",
            "The live demo runs the same engine in the browser, so notes never leave the visitor's device. An automated test keeps it identical to the Python version.",
            "A Flask app with accounts and a SQLite database: hashed passwords, lockout, 15-minute idle sign-out, an append-only audit log and a strict security policy, plus a HIPAA readiness checklist.",
        ],
        "chips": ["Python", "Flask", "SQLite", "JavaScript", "ICD-10-CM & CPT", "HIPAA security"],
        "demo": "https://timhfleet.github.io/superbill-assist/demo.html",
        "links": [
            {"label": "Live app", "href": "https://superbill-assist.onrender.com"},
            {"label": "Website", "href": "https://timhfleet.github.io/superbill-assist/"},
            {"label": "Watch the video", "href": "https://timhfleet.github.io/superbill-assist/video.html"},
            {"label": "Code", "href": "https://github.com/timHfleet/superbill-assist"},
        ],
    },
]

SHIFT_STEPS = [
    {
        "title": "Get ready",
        "text": "Robots clean, on current firmware and deploy-ready. Stations covered and staffing confirmed.",
        "checks": ["Firmware current on every robot", "Robots clean and deploy-ready", "Call-outs known, coverage planned"],
    },
    {
        "title": "Assign the floor",
        "text": "Operators scheduled to stations and tasks. Safety checks done before robots move.",
        "checks": ["Operators matched to stations and tasks", "Break plan set before the shift starts", "Safety checks done before robots move"],
    },
    {
        "title": "Keep it running",
        "text": "Watch throughput and data quality. Cover gaps when someone is out or a robot goes down.",
        "checks": ["Throughput against goal", "Data quality on every episode", "Spare operators moved to where robots wait"],
    },
    {
        "title": "Fix and escalate",
        "text": "Recover robots, reset scenes and troubleshoot. Log defects and send them to the right team.",
        "checks": ["Robot recovery and scene resets", "Foxglove telemetry and SSH diagnostics", "Defects logged with the detail engineers need"],
    },
    {
        "title": "Report and hand off",
        "text": "Share the numbers, blockers and open issues so the next shift starts clean.",
        "checks": ["Shift numbers and misses, with the reasons", "Open robot issues passed to the next lead", "Blockers raised to engineering and management"],
    },
]

OPS_CAPS = [
    {
        "icon": "people",
        "title": "People",
        "lede": "The right people at the right stations, trained to the standard and coached when they drift.",
        "items": [
            "Schedule operators and keep every shift covered through call-outs and staffing gaps.",
            "Trained and onboarded 70+ new operators on robot operation, data collection and quality standards.",
            "Coach on work standards, address issues directly, and relay operator concerns to management.",
        ],
        "floor": "I was promoted from operator to supervisor in seven months, so I can demonstrate any task, not just describe it.",
    },
    {
        "icon": "chart",
        "title": "Output",
        "lede": "Hitting the numbers with data that is actually usable for training.",
        "items": [
            "Track throughput and data-quality KPIs every shift.",
            "Validate robot training and evaluation data before it enters the pipeline, and review model outputs for errors, edge cases and coverage gaps.",
            "Report status, misses and the reasons behind them to engineering and management.",
        ],
        "floor": "A bad episode caught on the floor costs minutes. Caught in training, it costs the model.",
    },
    {
        "icon": "wrench",
        "title": "Robots and equipment",
        "lede": "Finding why a robot stopped and getting it back to work fast.",
        "items": [
            "Diagnose and fix hardware issues: sensors, actuators, connectors and mechanical assemblies.",
            "Robot recovery and scene resets so sessions keep running safely.",
            "Foxglove telemetry and SSH diagnostics to find the cause, and clear defect logs for the hardware team.",
        ],
        "floor": "I used Foxglove daily to review robot data and telemetry, and SSH to command robots remotely for testing.",
    },
    {
        "icon": "doc",
        "title": "Process",
        "lede": "The same task done the same way on every shift, written down so it scales.",
        "items": [
            "Authored the SOPs, troubleshooting guides and safety training the floor runs on.",
            "Standardized workflows for robotics data collection and model learning tasks.",
            "Turn fixes that work on one shift into the written standard, and built shift handoff reports into my fleet ops dashboard.",
        ],
        "floor": "When a new operator has a question, the answer should already be in a guide.",
    },
    {
        "icon": "shield",
        "title": "Safety and compliance",
        "lede": "People work next to moving robots. Safety comes before output.",
        "items": [
            "Enforce safe robot-operation and lab protocols on the floor.",
            "Run routine safety checks before and during the shift.",
            "Log, investigate and escalate incidents to keep the team compliant during data collection.",
        ],
        "floor": "Near misses get logged too: they show where the next incident would come from.",
    },
    {
        "icon": "chat",
        "title": "Working with other teams",
        "lede": "The link between the floor and the engineers who depend on it.",
        "items": [
            "Primary floor point of contact for ML engineers and the robotics, AI and hardware teams.",
            "Escalate data, robot and hardware defects with the detail engineers need to act.",
            "Communicate status, technical blockers and process bottlenecks, and bring new workflows to the floor.",
        ],
        "floor": "A good escalation says what broke, how often, what it costs the floor, and what I already tried.",
    },
    {
        "icon": "building",
        "title": "Facilities and budget",
        "lede": "The space, vendors and supplies behind a working site, with an eye on cost.",
        "items": [
            "Owned office and facilities coordination for a 100+ person site.",
            "Vendor management, supply ordering and workspace setup.",
            "Cost-aware: my fleet ops dashboard tracks cost per usable episode, so spending ties back to output.",
        ],
        "floor": "Operators shouldn't have to think about where supplies come from. That's my job.",
    },
    {
        "icon": "truck",
        "title": "Logistics and fleet readiness",
        "lede": "Every robot ready to work when the shift starts, at every site.",
        "items": [
            "Maintained a fleet of 150 humanoid robots: firmware kept current and deployed across sites.",
            "Every robot clean and deploy-ready, and stations ready before operators arrive.",
            "Robot and equipment logistics so the floor never waits on hardware or space.",
        ],
        "floor": "Readiness is checked before the shift, not discovered during it.",
    },
]

EXPERIENCE = [
    {
        "when": "Sep 2025 – Sep 2026",
        "title": "Operations Coordinator & Shift Supervisor",
        "org": "The Bot Company · San Francisco · AI robotics, general-purpose home robot",
        "metrics": [["7 mo", "to promotion"], ["~100", "operators · 3 shifts"], ["70+", "operators trained"], ["150", "humanoid robots"]],
        "bullets": [
            "Promoted after seven months; led daily floor operations for the data collection team: scheduling, work assignment, and coverage through disruptions.",
            "Owned data quality: validated robot training and evaluation data before it entered the training pipeline, and tracked throughput and quality KPIs.",
            "Primary floor contact for ML, robotics and hardware engineers: escalated defects, blockers and process bottlenecks.",
            "Trained 70+ operators and wrote the SOPs, troubleshooting guides and safety training the floor runs on.",
            "Maintained a 150-robot humanoid fleet; cut downtime with hardware troubleshooting and Foxglove/SSH diagnostics.",
        ],
    },
    {
        "when": "Feb 2025 – Aug 2025",
        "title": "Research & Development Operator",
        "org": "The Bot Company · San Francisco",
        "metrics": [],
        "bullets": [
            "Teleoperated robots (VR, haptic and handheld controllers) to collect real-world household task data.",
            "Ran pick-and-place manipulation, robot recovery and scene resets; validated data for accuracy and consistency.",
            "Diagnosed sensors, actuators, connectors and mechanical assemblies; used Foxglove telemetry and SSH daily.",
        ],
    },
    {
        "when": "2012 – 2020",
        "title": "Data operations & QA",
        "org": "A decade of accuracy-critical data work across fintech, airline, healthcare and mortgage accounts",
        "earlier": True,
        "metrics": [],
        "roles": [
            ["Data Operations Analyst", "ECE Consulting Group, Robinhood account", "2018–2020"],
            ["Customer Care Specialist", "Concentrix, United Airlines MileagePlus", "2016–2017"],
            ["Senior Process Executive", "Cognizant, Computershare", "2015"],
            ["Insurance Verification Specialist", "Arriva Medical", "2014–2015"],
            ["Medical Chart Specialist", "Altegra Health", "2014"],
            ["Senior Business Process Associate", "UST Global, Title Source", "2012–2014"],
        ],
        "bullets": [],
    },
]

# "evidence" points at sections of this page that back each skill up.
SKILLS = [
    {
        "icon": "agent",
        "title": "AI agentic engineering",
        "wide": True,
        "text": "Shipping full-stack apps with AI coding agents (Claude Code): breaking work into agent-sized tasks, writing clear specs, reviewing and testing agent-written code, and checking it live before deploying.",
        "evidence": [["Robot Simulator", "arm-sim"], ["Fleet Ops Metrics", "fleet-ops"], ["Fleet Tickets", "fleet-tickets"], ["Superbill Assist", "superbill-assist"]],
    },
    {
        "icon": "people",
        "title": "Floor operations & leadership",
        "text": "Shift execution, operator scheduling, coverage planning, training and coaching, SOP writing, safety protocols and incident escalation.",
        "evidence": [["Shift coverage simulator", "shift-sim"], ["How I run a shift", "ops-management"], ["Shift Supervisor role", "experience"]],
    },
    {
        "icon": "wrench",
        "title": "Robotics hands-on",
        "text": "Fleet maintenance and firmware rollout, hardware troubleshooting, Foxglove telemetry, SSH and Linux, teleoperation, pick-and-place, robot recovery.",
        "evidence": [["R&D Operator role", "experience"], ["Robots and equipment", "ops-management"], ["Fleet Tickets", "fleet-tickets"]],
    },
    {
        "icon": "cube",
        "title": "Robotics software",
        "text": "Forward and inverse kinematics (analytic, Jacobian, CCD), motion planning, multi-arm collision checking, 3D visualization with three.js.",
        "evidence": [["Robot Simulator", "arm-sim"], ["Play: Fold-Off and Jenga", "play"]],
    },
    {
        "icon": "chart",
        "title": "Data & analytics",
        "text": "Ops KPI design (QA pass rate, MTBF/MTTR, utilization, cost per episode), data validation, predictive maintenance scoring, Excel and SQL.",
        "evidence": [["Fleet Ops Metrics", "fleet-ops"], ["Shift coverage simulator", "shift-sim"]],
    },
    {
        "icon": "code",
        "title": "Engineering",
        "text": "Python (FastAPI, NumPy, pandas, pytest), SQL, React + TypeScript, Docker, Git/GitHub, cloud deployment on Render.",
        "evidence": [["This site: React + FastAPI", "top"], ["Fleet Ops Metrics", "fleet-ops"], ["Superbill Assist", "superbill-assist"]],
    },
    {
        "icon": "cap",
        "title": "Education",
        "text": "Full-Stack Web Development (MERN), Zuitt Coding Bootcamp, 2022–2023. B.S. Information Technology coursework, Northeastern College and Isabela State University.",
        "evidence": [],
    },
]


def content() -> dict:
    return {
        "profile": PROFILE,
        "stats": STATS,
        "projects": PROJECTS,
        "shiftSteps": SHIFT_STEPS,
        "opsCaps": OPS_CAPS,
        "experience": EXPERIENCE,
        "skills": SKILLS,
    }
