import { CAPABILITIES } from '../data/story.js'

export default function Capabilities() {
  return (
    <section className="section capabilities page reveal" id="capabilities">
      <div className="section-head">
        <div>
          <p className="eyebrow">What I bring</p>
          <h2>Four things I keep sharpening.</h2>
        </div>
      </div>
      <div className="capability-grid">
        {CAPABILITIES.map((item, index) => (
          <article className="capability" key={item.title}>
            <span className="capability-number">0{index + 1}</span>
            <span className="capability-icon" aria-hidden="true">{item.icon}</span>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
