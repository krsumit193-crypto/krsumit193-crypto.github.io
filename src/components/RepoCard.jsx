const COLORS = {
  Python: '#3776AB',
  Java: '#E76F00',
  JavaScript: '#F7DF1E',
  TypeScript: '#3178C6',
  'C++': '#00599C',
  Go: '#00ADD8',
  Rust: '#DEA584',
  HTML: '#E34F26',
  CSS: '#1572B6',
}

const DESCRIPTIONS = {
  'krsumit193-crypto.github.io':
    'This portfolio - React + Vite, live GitHub data and a cached fallback for rate limits.',
}

function describe(repo) {
  return DESCRIPTIONS[repo.name] || repo.description || 'No description on GitHub yet.'
}

function formatDate(value) {
  if (!value) return 'recently'
  return new Date(value).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export default function RepoCard({ repo }) {
  return (
    <article className="repo-card">
      <div className="repo-top">
        <span className="repo-icon" aria-hidden="true">{repo.fork ? '⑂' : '▣'}</span>
        <div className="repo-heading">
          <h3>
            <a href={repo.html_url} target="_blank" rel="noreferrer">
              {repo.name}
            </a>
          </h3>
          {repo.fork && <span className="fork-tag">fork</span>}
        </div>
      </div>

      <p className="repo-desc">{describe(repo)}</p>

      <div className="repo-tags">
        {repo.language && (
          <span className="language-tag">
            <i style={{ background: COLORS[repo.language] || '#8B93A7' }} aria-hidden="true" />
            {repo.language}
          </span>
        )}
        <span title="Stars">★ {repo.stargazers_count || 0}</span>
        <span title="Forks">⑂ {repo.forks_count || 0}</span>
      </div>

      <div className="repo-bottom">
        <span className="updated">Updated {formatDate(repo.updated_at)}</span>
        <span className="repo-links">
          {repo.homepage && (
            <a href={repo.homepage} target="_blank" rel="noreferrer">
              Demo ↗
            </a>
          )}
          <a href={repo.html_url} target="_blank" rel="noreferrer">
            Code ↗
          </a>
        </span>
      </div>
    </article>
  )
}
