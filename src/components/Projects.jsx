import { useMemo, useState } from 'react'
import RepoCard from './RepoCard.jsx'

export default function Projects({ repos }) {
  const [query, setQuery] = useState('')
  const [language, setLanguage] = useState('All')
  const [includeForks, setIncludeForks] = useState(false)
  const [sort, setSort] = useState('updated')

  const languages = useMemo(() => {
    const found = new Set(repos.map((repo) => repo.language).filter(Boolean))
    return ['All', ...Array.from(found).sort((a, b) => a.localeCompare(b))]
  }, [repos])

  const visible = useMemo(() => {
    const term = query.trim().toLowerCase()
    return repos
      .filter((repo) => includeForks || !repo.fork)
      .filter((repo) => language === 'All' || repo.language === language)
      .filter((repo) => {
        if (!term) return true
        const haystack = `${repo.name} ${repo.description || ''} ${repo.language || ''}`.toLowerCase()
        return haystack.includes(term)
      })
      .sort((a, b) => {
        if (sort === 'stars') return b.stargazers_count - a.stargazers_count
        if (sort === 'name') return a.name.localeCompare(b.name)
        return new Date(b.updated_at) - new Date(a.updated_at)
      })
  }, [repos, query, language, includeForks, sort])

  return (
    <section className="section projects page reveal" id="projects">
      <div className="section-head">
        <div>
          <p className="eyebrow">The archive</p>
          <h2>Every repository, one place.</h2>
          <p className="section-sub">Live GitHub data - search, filter and sort the full record.</p>
        </div>
        <span className="section-count">
          {visible.length} {visible.length === 1 ? 'repo' : 'repos'}
        </span>
      </div>

      <div className="filters">
        <label className="search-field">
          <span aria-hidden="true">⌕</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search projects..."
            aria-label="Search projects"
          />
        </label>

        <div className="chips" role="group" aria-label="Filter by language">
          {languages.map((item) => (
            <button
              key={item}
              type="button"
              className={`chip ${language === item ? 'is-active' : ''}`}
              onClick={() => setLanguage(item)}
              aria-pressed={language === item}
            >
              {item}
            </button>
          ))}
        </div>

        <label className="fork-toggle">
          <input
            type="checkbox"
            checked={includeForks}
            onChange={(event) => setIncludeForks(event.target.checked)}
          />
          Include forks
        </label>

        <select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Sort projects">
          <option value="updated">Recently updated</option>
          <option value="stars">Most stars</option>
          <option value="name">Name A-Z</option>
        </select>
      </div>

      {visible.length > 0 ? (
        <div className="repo-grid">
          {visible.map((repo) => (
            <RepoCard key={repo.id || repo.name} repo={repo} />
          ))}
        </div>
      ) : (
        <div className="empty-state">No repositories match those filters.</div>
      )}
    </section>
  )
}
