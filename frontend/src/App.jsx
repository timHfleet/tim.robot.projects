import { useEffect } from 'react'
import content from './data/content.json'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import { Play, Stats } from './components/Play.jsx'
import { AdditionalProjects, Projects, useTechFilter } from './components/Projects.jsx'
import Ops from './components/Ops.jsx'
import { Contact, Experience, Resume, Skills } from './components/About.jsx'

// content.json is written by the Python backend (python -m backend.export_static),
// from backend/app/content.py: the same data the API serves at /api/content.
export default function App() {
  const filter = useTechFilter(content.projects)

  // Honor a #hash on first load (React renders after the browser tried to scroll).
  useEffect(() => {
    const id = decodeURIComponent(location.hash.slice(1))
    if (id) setTimeout(() => document.getElementById(id)?.scrollIntoView(), 50)
  }, [])

  return (
    <>
      <Nav data={content} />
      <main id="top">
        <Hero profile={content.profile} />
        <Stats stats={content.stats} />
        <Play />
        <Projects projects={content.projects} filter={filter} />
        <Ops steps={content.shiftSteps} caps={content.opsCaps} />
        <Experience roles={content.experience} />
        <Skills skills={content.skills} />
        <AdditionalProjects projects={content.projects} filter={filter} />
        <Resume profile={content.profile} />
        <Contact profile={content.profile} />
      </main>
      <footer className="footer">
        <span>© 2026 Timothy Herrera</span>
        <span>
          Built with React and a Python (FastAPI) backend. Press <kbd>/</kbd> to jump anywhere.
        </span>
      </footer>
    </>
  )
}
