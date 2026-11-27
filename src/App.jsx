import { useEffect, useState } from 'react'
import { GITHUB_USER, github } from './api.js'
import About from './components/About.jsx'
import Capabilities from './components/Capabilities.jsx'
import Contact from './components/Contact.jsx'
import Featured from './components/Featured.jsx'
import Hero from './components/Hero.jsx'
import Journey from './components/Journey.jsx'
import Projects from './components/Projects.jsx'
import ScrollProgress from './components/ScrollProgress.jsx'
import Ticker from './components/Ticker.jsx'
import snapshot from './data/profile.json'
import useReveal from './hooks/useReveal.js'

function formatTime(value) {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return ''
  return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
}

export default function App() {
  const [data, setData] = useState(snapshot)
  const [source, setSource] = useState('snapshot')
  const [refreshing, setRefreshing] = useState(true)
  useReveal()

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
      <ScrollProgress />
      <header className="topbar">
        <a className="brand" href="#top">
          <span aria-hidden="true">◈</span>
          <strong>{profile.name || profile.login}</strong>
        </a>
        <nav aria-label="Main navigation">
          <a href="#featured">Work</a>
          <a href="#capabilities">Stack</a>
          <a href="#journey">Journey</a>
          <a href="#projects">Archive</a>
        </nav>
        <span className={`data-badge ${source}`} title="GitHub data source">
          <span className="dot" aria-hidden="true" />
          {refreshing ? 'Refreshing GitHub...' : source === 'live' ? 'Live GitHub data' : 'Cached snapshot'}
          {!refreshing && fetchedAt && <small>{formatTime(fetchedAt)}</small>}
        </span>
      </header>

      <main id="top">
        <Hero profile={profile} />
        <Ticker />
        <About repos={repos} />
        <Featured />
        <Capabilities />
        <Journey />
        <Projects repos={repos} />
        <Contact profile={profile} />
      </main>

      <footer className="page footer">
        <span>
          Built with React + Vite · Profile data from{' '}
          <a href={`https://github.com/${GITHUB_USER}`} target="_blank" rel="noreferrer">
            @{GITHUB_USER}
          </a>
        </span>
        <span>Curated stories · Live GitHub archive · No token in the browser.</span>
      </footer>
    </div>
  )
}
