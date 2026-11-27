import Stats from './Stats.jsx'

export default function About({ profile, repos }) {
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
      <div className="about-stats">
        <Stats profile={profile} repos={repos} />
        <p className="stats-note">Numbers pulled live from the public GitHub API.</p>
      </div>
    </section>
  )
}
