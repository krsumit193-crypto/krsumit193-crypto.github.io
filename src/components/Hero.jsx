import { useEffect, useRef, useState } from 'react'
import { ROLES } from '../data/story.js'

function formatSince(value) {
  return value ? `GitHub since ${new Date(value).getFullYear()}` : 'Building in public'
}

export default function Hero({ profile }) {
  const [roleIndex, setRoleIndex] = useState(0)
  const heroRef = useRef(null)

  useEffect(() => {
    const timer = setInterval(() => setRoleIndex((index) => (index + 1) % ROLES.length), 2800)
    return () => clearInterval(timer)
  }, [])

  function handleMove(event) {
    const bounds = heroRef.current?.getBoundingClientRect()
    if (!bounds) return
    heroRef.current.style.setProperty('--mx', `${event.clientX - bounds.left}px`)
    heroRef.current.style.setProperty('--my', `${event.clientY - bounds.top}px`)
  }

  return (
    <section className="hero" id="about" ref={heroRef} onMouseMove={handleMove}>
      <div className="aurora" aria-hidden="true">
        <span className="aurora-a" />
        <span className="aurora-b" />
        <span className="aurora-c" />
      </div>
      <div className="hero-grid" aria-hidden="true" />
      <div className="cursor-glow" aria-hidden="true" />
      <span className="hero-sweep" aria-hidden="true" />

      <div className="hero-inner page">
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow">
            <span className="live-pulse" aria-hidden="true" />
            Building in public · Jaipur, IN
          </p>

          <h1>
            I&apos;m <em>{profile.name || profile.login}</em>.
          </h1>

          <p className="hero-role" aria-live="polite">
            <span className="hero-role-label">I build</span>{' '}
            <span className="hero-role-text" key={roleIndex}>
              {ROLES[roleIndex]}
            </span>
            <span className="caret" aria-hidden="true" />
          </p>

          <p className="hero-bio">{profile.bio}</p>

          <div className="hero-actions">
            <a className="button primary" href="#featured">
              Explore the work <span aria-hidden="true">↘</span>
            </a>
            <a className="button ghost" href={profile.html_url} target="_blank" rel="noreferrer">
              GitHub profile <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="hero-meta">
            <span>@{profile.login}</span>
            <i aria-hidden="true" />
            <span>{formatSince(profile.created_at)}</span>
            <i aria-hidden="true" />
            <span>{profile.location || 'India'}</span>
          </div>
        </div>

        <div className="hero-art">
          <div className="orbit" aria-hidden="true">
            <span className="orbit-ring" />
            <span className="orbit-dot" />
          </div>
          <div className="portrait">
            <img src={profile.avatar_url} alt={`${profile.name || profile.login} on GitHub`} />
          </div>
          <div className="terminal" aria-hidden="true">
            <div className="terminal-bar">
              <i /><i /><i />
              <span>~/sumit</span>
            </div>
            <pre>
              <span className="prompt">$</span> git log --oneline{'\n'}
              <span className="terminal-dim">e510371</span> ship cinematic portfolio{'\n'}
              <span className="terminal-dim">4622440</span> add dev roadmaps{'\n'}
              <span className="terminal-dim">f177483</span> squash bugs, keep tests green{'\n'}
              <span className="prompt">$</span> <span className="caret" />
            </pre>
          </div>
          <div className="art-caption">code · test · ship · repeat</div>
        </div>
      </div>

      <a className="scroll-cue" href="#about-more">
        <span>Scroll to explore</span>
        <b aria-hidden="true">↓</b>
      </a>
    </section>
  )
}
