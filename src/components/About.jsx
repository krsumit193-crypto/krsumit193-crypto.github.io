export default function About({ repos }) {
  const languages = Array.from(new Set(repos.map((repo) => repo.language).filter(Boolean))).sort((a, b) =>
    a.localeCompare(b),
  )

  return (
    <section className="section about page reveal" id="about-more">
      <div className="about-copy">
        <p className="eyebrow">The short version</p>
        <h2>I care about the part after <em>“it works.”</em></h2>
        <p>
          I&apos;m a B.Tech CSE student who likes turning messy problems into small, well-tested
          systems. My favourite work sits where backend discipline meets a front end that actually
          feels good to use.
        </p>
        <p>
          These days that means Spring Boot and FastAPI services, React interfaces, CI that stays
          green, and open-source pull requests that someone else can read without a translator.
        </p>
      </div>

      <div className="about-languages">
        <span className="about-languages-label">Languages in repositories</span>
        <div className="language-cloud" aria-label="Repository languages">
          {languages.length > 0 ? (
            languages.map((language) => <span key={language}>{language}</span>)
          ) : (
            <span>More on GitHub</span>
          )}
        </div>
        <p className="language-note">Derived from live public GitHub data - no vanity counters.</p>
      </div>
    </section>
  )
}
