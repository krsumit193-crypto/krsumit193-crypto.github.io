import { useState } from 'react'

export default function Contact({ profile }) {
  const [copied, setCopied] = useState(false)

  async function copyHandle() {
    let copiedOk = false
    try {
      await navigator.clipboard.writeText(profile.login)
      copiedOk = true
    } catch {
      // Clipboard API can be blocked in embedded browsers; fall back to a temporary selection.
      const input = document.createElement('textarea')
      input.value = profile.login
      input.style.position = 'fixed'
      input.style.opacity = '0'
      document.body.appendChild(input)
      input.select()
      copiedOk = document.execCommand('copy')
      input.remove()
    }
    if (copiedOk) {
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    }
  }

  return (
    <section className="section contact page reveal" id="contact">
      <div className="contact-card">
        <div className="contact-halo" aria-hidden="true" />
        <p className="eyebrow">Next chapter</p>
        <h2>Let&apos;s build something worth shipping.</h2>
        <p className="contact-text">
          If you like tested backends, thoughtful interfaces and clean pull requests, we&apos;ll get along.
          The work is public; the next idea can be yours.
        </p>
        <div className="contact-actions">
          <a className="button primary" href={profile.html_url} target="_blank" rel="noreferrer">
            Open GitHub profile <span aria-hidden="true">↗</span>
          </a>
          <button className="button ghost" type="button" onClick={copyHandle}>
            {copied ? 'Copied!' : `Copy @${profile.login}`}
          </button>
        </div>
        <span className="contact-note" aria-live="polite">
          {copied ? 'Handle ready to paste.' : 'No forms, no spam - just a way to reach me.'}
        </span>
      </div>
    </section>
  )
}
