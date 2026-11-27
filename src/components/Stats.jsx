export default function Stats({ profile, repos }) {
  const stars = repos.reduce((sum, repo) => sum + (repo.stargazers_count || 0), 0)
  const languages = new Set(repos.map((repo) => repo.language).filter(Boolean)).size

  const items = [
    { label: 'Public repos', value: profile.public_repos ?? repos.length, hint: 'on GitHub' },
    { label: 'Followers', value: profile.followers ?? 0, hint: 'github.com' },
    { label: 'Stars earned', value: stars, hint: 'across repos' },
    { label: 'Languages', value: languages, hint: 'in repositories' },
  ]

  return (
    <section className="stats" aria-label="GitHub statistics">
      {items.map((item) => (
        <article className="stat-card" key={item.label}>
          <strong>{item.value}</strong>
          <span className="stat-label">{item.label}</span>
          <small>{item.hint}</small>
        </article>
      ))}
    </section>
  )
}
