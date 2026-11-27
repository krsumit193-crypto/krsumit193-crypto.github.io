import { JOURNEY } from '../data/story.js'

export default function Journey() {
  return (
    <section className="section journey page reveal" id="journey">
      <div className="section-head">
        <div>
          <p className="eyebrow">The journey</p>
          <h2>From syntax to shipped systems.</h2>
          <p className="section-sub">A timeline built from the repositories and work that actually happened.</p>
        </div>
      </div>

      <ol className="timeline">
        {JOURNEY.map((item) => (
          <li key={item.year}>
            <span className="timeline-year">{item.year}</span>
            <span className="timeline-dot" aria-hidden="true" />
            <div className="timeline-card">
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
