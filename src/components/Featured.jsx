import { ALSO_SHIPPED, FEATURES } from '../data/story.js'

function FeatureVisual({ feature, index }) {
  return (
    <div className="feature-visual" aria-hidden="true">
      <div className="feature-glow" />
      <span className="feature-index">0{index + 1}</span>
      <div className="visual-window">
        <div className="visual-bar">
          <i /><i /><i />
          <span>{feature.id}.log</span>
        </div>
        <div className="visual-body">
          <div className="visual-line w80" />
          <div className="visual-line w55" />
          <div className="visual-line w90" />
          <div className="visual-chart">
            {[38, 62, 45, 78, 54, 88, 70].map((height, i) => (
              <span key={i} style={{ height: `${height}%` }} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Featured() {
  return (
    <section className="section featured page reveal" id="featured">
      <div className="section-head">
        <div>
          <p className="eyebrow">Featured builds</p>
          <h2>Work with a story, not just a URL.</h2>
          <p className="section-sub">Short case studies curated from public READMEs, commits and demos.</p>
        </div>
        <span className="section-count">Selected · 2025—2026</span>
      </div>

      <div className="feature-list">
        {FEATURES.map((feature, index) => (
          <article
            className={`feature ${index % 2 === 1 ? 'is-reversed' : ''}`}
            key={feature.id}
            style={{ '--accent': feature.accent }}
          >
            <FeatureVisual feature={feature} index={index} />

            <div className="feature-copy">
              <span className="feature-kicker">{feature.kicker}</span>
              <h3>{feature.title}</h3>
              <p className="feature-subtitle">{feature.subtitle}</p>

              <dl className="feature-story">
                <div>
                  <dt>Problem</dt>
                  <dd>{feature.problem}</dd>
                </div>
                <div>
                  <dt>What I did</dt>
                  <dd>{feature.approach}</dd>
                </div>
                <div>
                  <dt>Outcome</dt>
                  <dd>{feature.outcome}</dd>
                </div>
              </dl>

              <div className="feature-metrics">
                {feature.metrics.map((metric) => (
                  <div key={metric.label}>
                    <strong>{metric.value}</strong>
                    <span>{metric.label}</span>
                  </div>
                ))}
              </div>

              <div className="feature-stack">
                {feature.stack.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>

              <div className="feature-links">
                {feature.links.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    className={link.label.startsWith('Open') ? 'text-link' : 'button ghost'}
                  >
                    {link.label} <span aria-hidden="true">↗</span>
                  </a>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="also-shipped">
        <span className="also-label">Also shipped</span>
        {ALSO_SHIPPED.map((item) => (
          <a key={item.title} href={item.url} target="_blank" rel="noreferrer">
            <strong>{item.title}</strong>
            <span>{item.text}</span>
          </a>
        ))}
      </div>
    </section>
  )
}
