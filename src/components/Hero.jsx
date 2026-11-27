function formatSince(value) {
  if (!value) return 'GitHub member'
  const year = new Date(value).getFullYear()
  return `On GitHub since ${year}`
}

export default function Hero({ profile }) {
  return (
    <section className="hero" id="about">
      <div className="hero-copy">
        <p className="eyebrow">Hello, I&apos;m</p>
        <h1>
          {profile.name || profile.login} <span aria-hidden="true">👋</span>
        </h1>
        <p className="hero-bio">{profile.bio || 'Aspiring software developer, learning in public.'}</p>

        <div className="hero-meta">
          {profile.location && (
            <span className="meta-item">
              <span aria-hidden="true">📍</span> {profile.location}
            </span>
          )}
          <span className="meta-item">
            <span aria-hidden="true">🔗</span> @{profile.login}
          </span>
          <span className="meta-item">
            <span aria-hidden="true">📅</span> {formatSince(profile.created_at)}
          </span>
        </div>

        <div className="hero-actions">
          <a className="button primary" href={profile.html_url} target="_blank" rel="noreferrer">
            View GitHub profile <span aria-hidden="true">↗</span>
          </a>
          {profile.blog && (
            <a className="button secondary" href={profile.blog} target="_blank" rel="noreferrer">
              Website <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      </div>

      <div className="hero-visual">
        <div className="avatar-ring">
          <img src={profile.avatar_url} alt={`${profile.name || profile.login} on GitHub`} />
        </div>
        <div className="status-card">
          <span className="dot" aria-hidden="true" />
          <span>
            <strong>Public profile</strong>
            <small>Projects sync from GitHub</small>
          </span>
        </div>
      </div>
    </section>
  )
}
