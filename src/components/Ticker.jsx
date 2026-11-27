import { STACK_TICKER } from '../data/story.js'

export default function Ticker() {
  const items = [...STACK_TICKER, ...STACK_TICKER]
  return (
    <div className="ticker" aria-label="Technology stack">
      <div className="ticker-track">
        {items.map((item, index) => (
          <span key={`${item}-${index}`}>
            {item} <i aria-hidden="true">✦</i>
          </span>
        ))}
      </div>
    </div>
  )
}
