import { useState } from 'react'
import { ArrowRight, Check } from './Icons'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [done, setDone] = useState(false)

  const submit = (event) => {
    event.preventDefault()
    const value = email.trim()
    if (!EMAIL_PATTERN.test(value)) {
      setError('Enter a valid email address.')
      return
    }
    try {
      const key = 'rmrdyes.list.v1'
      const stored = JSON.parse(window.localStorage.getItem(key) || '[]')
      const list = Array.isArray(stored) ? stored : []
      window.localStorage.setItem(key, JSON.stringify([...new Set([...list, value])]))
    } catch {
      /* the confirmation still shows if storage is blocked */
    }
    setError('')
    setDone(true)
  }

  return (
    <section className="newsletter" aria-labelledby="newsletter-title">
      <div className="container newsletter__inner">
        <div className="newsletter__copy">
          <p className="eyebrow">The list</p>
          <h2 id="newsletter-title">
            First look at <em>the next dye</em>.
          </h2>
          <p className="newsletter__lede">
            Pieces are released a few at a time. Leave an address and we’ll write when the next
            batch is ready — no more than that.
          </p>
        </div>

        <div className="newsletter__form-wrap">
          {done ? (
            <div className="newsletter__done" role="status">
              <span className="newsletter__done-mark">
                <Check size={18} />
              </span>
              <div>
                <p className="newsletter__done-title">You’re on the list.</p>
                <p className="small">
                  {email.trim()} was saved in this browser. We’ll be in touch when the next batch is
                  ready.
                </p>
              </div>
            </div>
          ) : (
            <form className="newsletter__form" onSubmit={submit} noValidate>
              <label className="field__label" htmlFor="newsletter-email">
                Email address
              </label>
              <div className="newsletter__row">
                <input
                  id="newsletter-email"
                  className="input"
                  type="email"
                  name="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value)
                    if (error) setError('')
                  }}
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? 'newsletter-error' : 'newsletter-note'}
                />
                <button type="submit" className="btn btn--acid newsletter__submit">
                  Join <ArrowRight size={14} />
                </button>
              </div>
              {error ? (
                <p className="field__error" id="newsletter-error" role="alert">
                  {error}
                </p>
              ) : (
                <p className="small newsletter__note" id="newsletter-note">
                  Preview build: addresses stay in this browser.
                </p>
              )}
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
