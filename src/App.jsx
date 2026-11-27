import { useEffect, useState } from 'react'
import { GITHUB_USER, github } from './api.js'
import Hero from './components/Hero.jsx'
import Projects from './components/Projects.jsx'
import Stats from './components/Stats.jsx'
import snapshot from './data/profile.json'

const KEYWORD_SKILLS = [
  ['spring boot', 'Spring Boot'],
  ['fastapi', 'FastAPI'],
  ['react', 'React'],
  ['vite', 'Vite'],
  ['mysql', 'MySQL'],
  ['sqlite', 'SQLite'],
  ['maven', 'Maven'],
  ['jwt', 'JWT'],
  ['dsa', 'DSA'],
]

function deriveSkills(repos) {
  const text = repos.map((repo) => `${repo.name} ${repo.description || ''}`).join(' ').toLowerCase()
  const languages = repos.map((repo) => repo.language).filter(Boolean)
  const extras = KEYWORD_SKILLS.filter(([needle]) => text.includes(needle)).map(([, label]) => label)
  return Array.from(new Set([...languages, ...extras])).sort((a, b) => a.localeCompare(b))
}

function formatTime(value) {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return ''
  return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
}

function Skills({ repos }) {
  const skills = deriveSkills(repos)
  return (
    <section className="skills" id="skills">
      <div>
        <p className="eyebrow">Toolbox</p>
        <h2>Skills & technologies</h2>
        <p className="section-sub">Derived from repository languages and descriptions.</p>
      </div>
      <div className="skill-list" aria-label="Skills">
        {skills.map((skill) => (
          <span className="skill" key={skill}>{skill}</span>
        ))}
      </div>
    </section>
  )
}

export default function App() {
  const [data, setData] = useState(snapshot)
  const [source, setSource] = useState('snapshot')
  const [refreshing, setRefreshing] = useState(true)

  useEffect(() => {
    let cancelled = false
    async function load() {
      try {
        const [profile, repos] = await Promise.all([github.profile(), github.repos()])
        if (cancelled) return
        setData({ profile, repos, fetchedAt: new Date().toISOString() })
        setSource('live')
      } catch {
        if (!cancelled) setSource('snapshot')
      } finally {
        if (!cancelled) setRefreshing(false)
      }
    }
    load()
    return () => { cancelled = true }
  }, [])

  const { profile, repos, fetchedAt } = data

  return (
    <div className="site">
      <header className="topbar">
        <a className="brand" href="#top">
          <span aria-hidden="true">👨‍💻</span>
          <strong>{profile.name || profile.login}</strong>
        </a>
        <nav aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
        </nav>
        <span className={`data-badge ${source}`} title="GitHub data source">
          <span className="dot" aria-hidden="true" />
          {refreshing ? 'Refreshing GitHub...' : source === 'live' ? 'Live GitHub data' : 'Cached snapshot'}
          {!refreshing && fetchedAt && <small>{formatTime(fetchedAt)}</small>}
        </span>
      </header>

      <main className="page" id="top">
        <Hero profile={profile} />
        <Stats profile={profile} repos={repos} />
        <Skills repos={repos} />
        <Projects repos={repos} />
      </main>

      <footer className="page footer">
        <span>
          Built with React + Vite · Data from{' '}
          <a href={`https://github.com/${GITHUB_USER}`} target="_blank" rel="noreferrer">
            @{GITHUB_USER}
          </a>
        </span>
        <span>No token in the browser - public GitHub API only.</span>
      </footer>
    </div>
  )
}
