import { useState } from 'react'
import { ArrowRight, Check } from '../components/Icons'
import { brand } from '../data/products'
import { useSeo } from '../lib/useSeo'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const topics = ['Order enquiry', 'Sizing & fit', 'Custom piece', 'Something else']

export default function Contact() {
  useSeo({
    title: 'Contact',
    description:
      'Contact Rmr Dyes — email rmrdyes@gmail.com, call 0915 881 6423 or send an Instagram DM to @rmr_dyes.',
  })

  const [values, setValues] = useState({ name: '', email: '', topic: topics[0], message: '' })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(null)
  const [copied, setCopied] = useState(false)

  const set = (key) => (event) => {
    const { value } = event.target
    setValues((previous) => ({ ...previous, [key]: value }))
    if (errors[key]) setErrors((previous) => ({ ...previous, [key]: undefined }))
  }

  const submit = (event) => {
    event.preventDefault()
    const found = {}
    if (values.name.trim().length < 2) found.name = 'Enter your name.'
    if (!EMAIL_PATTERN.test(values.email.trim())) found.email = 'Enter a valid email address.'
    if (values.message.trim().length < 10)
      found.message = 'Tell us a little more — at least 10 characters.'
    setErrors(found)
    const keys = Object.keys(found)
    if (keys.length > 0) {
      document.getElementById(keys[0])?.focus()
      return
    }
    setSent({ ...values })
    window.scrollTo(0, 0)
  }

  const messageText = sent
    ? [
        `Enquiry — ${sent.topic}`,
        '',
        sent.message,
        '',
        `Name: ${sent.name}`,
        `Email: ${sent.email}`,
      ].join('\n')
    : ''

  const mailto = `mailto:${brand.email}?subject=${encodeURIComponent(
    `${sent?.topic ?? 'Enquiry'} — Rmr Dyes`,
  )}&body=${encodeURIComponent(messageText)}`

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(messageText)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="container contact">
      <div className="contact__head">
        <p className="eyebrow">Contact</p>
        <h1>
          Write to <em>the studio</em>.
        </h1>
        <p className="lede">
          Orders, sizing, custom requests — email or Instagram DM both reach Rmr Dyes directly.
        </p>
      </div>

      <div className="contact__grid">
        <aside className="contact__aside">
          <dl className="contact__list">
            <div>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${brand.email}`}>{brand.email}</a>
              </dd>
            </div>
            <div>
              <dt>Phone</dt>
              <dd>
                <a href={`tel:${brand.phone}`}>{brand.phoneDisplay}</a>
              </dd>
            </div>
            <div>
              <dt>Instagram</dt>
              <dd>
                <a href={brand.instagramUrl} target="_blank" rel="noreferrer noopener">
                  {brand.instagramHandle}
                </a>
              </dd>
            </div>
            <div>
              <dt>Facebook</dt>
              <dd>
                <a href={brand.facebookUrl} target="_blank" rel="noreferrer noopener">
                  {brand.facebookLabel}
                </a>
              </dd>
            </div>
          </dl>
          <p className="small muted contact__note">
            No walk-in address is published — enquiries are handled by email and DM. Expect a reply
            from the studio, not a call centre.
          </p>
        </aside>

        {sent ? (
          <div className="form-success">
            <span className="form-success__mark">
              <Check size={18} />
            </span>
            <p className="eyebrow eyebrow--bare">Message ready</p>
            <h2>Send it through.</h2>
            <p className="lede">
              Open the email draft below, or copy the message and send it to{' '}
              <a href={`mailto:${brand.email}`}>{brand.email}</a>.
            </p>
            <pre className="form-success__summary">{messageText}</pre>
            <div className="form-success__actions">
              <a className="btn btn--ink" href={mailto}>
                Open email draft <ArrowRight size={14} />
              </a>
              <button type="button" className="btn" onClick={copy}>
                {copied ? 'Copied' : 'Copy message'}
              </button>
              <button
                type="button"
                className="link-arrow"
                onClick={() => {
                  setSent(null)
                  setValues({ name: '', email: '', topic: topics[0], message: '' })
                }}
              >
                Write another
              </button>
            </div>
            <p className="small muted">
              Preview build: messages are not sent from this site — they are prepared for your email
              app.
            </p>
          </div>
        ) : (
          <form className="contact-form" onSubmit={submit} noValidate>
            <div className="contact-form__row">
              <div className={`field${errors.name ? ' field--error' : ''}`}>
                <label className="field__label" htmlFor="contact-name">
                  Name
                </label>
                <input
                  id="contact-name"
                  className="input"
                  type="text"
                  autoComplete="name"
                  value={values.name}
                  onChange={set('name')}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                />
                {errors.name && (
                  <p className="field__error" id="contact-name-error" role="alert">
                    {errors.name}
                  </p>
                )}
              </div>
              <div className={`field${errors.email ? ' field--error' : ''}`}>
                <label className="field__label" htmlFor="contact-email">
                  Email
                </label>
                <input
                  id="contact-email"
                  className="input"
                  type="email"
                  autoComplete="email"
                  value={values.email}
                  onChange={set('email')}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                />
                {errors.email && (
                  <p className="field__error" id="contact-email-error" role="alert">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="field">
              <label className="field__label" htmlFor="contact-topic">
                Topic
              </label>
              <select
                id="contact-topic"
                className="select"
                value={values.topic}
                onChange={set('topic')}
              >
                {topics.map((topic) => (
                  <option key={topic} value={topic}>
                    {topic}
                  </option>
                ))}
              </select>
            </div>

            <div className={`field${errors.message ? ' field--error' : ''}`}>
              <label className="field__label" htmlFor="contact-message">
                Message
              </label>
              <textarea
                id="contact-message"
                className="textarea"
                value={values.message}
                onChange={set('message')}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'contact-message-error' : undefined}
                placeholder="Which piece, and what would you like to know?"
              />
              {errors.message && (
                <p className="field__error" id="contact-message-error" role="alert">
                  {errors.message}
                </p>
              )}
            </div>

            <button type="submit" className="btn btn--ink">
              Prepare message <ArrowRight size={14} />
            </button>
            <p className="small muted">
              We’ll open a draft email to {brand.email} with your message — nothing is sent
              automatically.
            </p>
          </form>
        )}
      </div>
    </div>
  )
}
