import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Check } from '../components/Icons'
import { brand } from '../data/products'
import { useCart } from '../context/CartContext'
import { useSeo } from '../lib/useSeo'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE_PATTERN = /^[0-9+()\-\s]{7,20}$/

const emptyForm = {
  name: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  postal: '',
  country: '',
  note: '',
}

function Field({ id, label, error, hint, className = '', children }) {
  return (
    <div className={`field${error ? ' field--error' : ''}${className ? ` ${className}` : ''}`}>
      <label className="field__label" htmlFor={id}>
        {label}
      </label>
      {children}
      {error ? (
        <p className="field__error" id={`${id}-error`} role="alert">
          {error}
        </p>
      ) : hint ? (
        <p className="field__hint">{hint}</p>
      ) : null}
    </div>
  )
}

function validate(values) {
  const errors = {}
  if (values.name.trim().length < 2) errors.name = 'Enter your full name.'
  if (!EMAIL_PATTERN.test(values.email.trim())) errors.email = 'Enter a valid email address.'
  if (values.phone.trim() && !PHONE_PATTERN.test(values.phone.trim()))
    errors.phone = 'Use digits, spaces, brackets or + only.'
  if (values.address.trim().length < 4) errors.address = 'Enter your street address.'
  if (values.city.trim().length < 2) errors.city = 'Enter your city or town.'
  if (values.postal.trim().length < 3) errors.postal = 'Enter your postal code.'
  if (values.country.trim().length < 2) errors.country = 'Enter your country.'
  return errors
}

export default function Checkout() {
  useSeo({
    title: 'Checkout',
    description: 'Prepare your Rmr Dyes order and send it to the studio by email.',
  })

  const { lines, subtotal, clearCart } = useCart()
  const [values, setValues] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [order, setOrder] = useState(null)
  const [copied, setCopied] = useState(false)

  const set = (key) => (event) => {
    const { value } = event.target
    setValues((previous) => ({ ...previous, [key]: value }))
    if (errors[key]) setErrors((previous) => ({ ...previous, [key]: undefined }))
  }

  const submit = (event) => {
    event.preventDefault()
    const found = validate(values)
    const keys = Object.keys(found)
    setErrors(found)
    if (keys.length > 0) {
      document.getElementById(keys[0])?.focus()
      return
    }

    const reference = `RD-${Date.now().toString(36).slice(-4).toUpperCase()}${Math.floor(
      Math.random() * 90 + 10,
    )}`
    setOrder({
      reference,
      customer: { ...values },
      lines: lines.map((line) => ({
        name: line.product.name,
        size: line.size,
        colourway: line.product.colourway,
        qty: line.qty,
        price: line.product.price,
      })),
      subtotal,
    })
    clearCart()
    setCopied(false)
    window.scrollTo(0, 0)
  }

  const orderText = order
    ? [
        `Order ${order.reference} — Rmr Dyes`,
        '',
        ...order.lines.map(
          (line) =>
            `${line.name} — size ${line.size} — ${line.qty} × $${line.price} = $${line.qty * line.price}`,
        ),
        '',
        `Subtotal: $${order.subtotal}`,
        '',
        `Name: ${order.customer.name}`,
        `Email: ${order.customer.email}`,
        `Phone: ${order.customer.phone || '—'}`,
        `Address: ${order.customer.address}, ${order.customer.city} ${order.customer.postal}, ${order.customer.country}`,
        order.customer.note ? `Note: ${order.customer.note}` : '',
      ]
        .filter(Boolean)
        .join('\n')
    : ''

  const mailto = `mailto:${brand.email}?subject=${encodeURIComponent(
    `Order ${order?.reference ?? ''} — Rmr Dyes`,
  )}&body=${encodeURIComponent(orderText)}`

  const copyOrder = async () => {
    try {
      await navigator.clipboard.writeText(orderText)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  if (order) {
    return (
      <div className="container checkout-page">
        <div className="checkout-success">
          <div className="form-success">
            <span className="form-success__mark">
              <Check size={18} />
            </span>
            <p className="eyebrow eyebrow--bare">Order prepared</p>
            <h1>Send it to the studio.</h1>
            <p className="lede">
              Nothing has been charged. Email this summary to {brand.email} and you’ll get a reply
              to confirm the piece, shipping and payment.
            </p>

            <dl className="checkout-summary">
              <div className="checkout-summary__ref">
                <dt>Reference</dt>
                <dd>{order.reference}</dd>
              </div>
              {order.lines.map((line) => (
                <div key={line.name}>
                  <dt>
                    {line.name} · {line.size} × {line.qty}
                  </dt>
                  <dd>${line.qty * line.price}</dd>
                </div>
              ))}
              <div className="checkout-summary__total">
                <dt>Total</dt>
                <dd>${order.subtotal}</dd>
              </div>
            </dl>

            <div className="checkout-details">
              <p className="mono-label">Deliver to</p>
              <p>
                {order.customer.name}
                <br />
                {order.customer.address}
                <br />
                {order.customer.city} {order.customer.postal}, {order.customer.country}
                <br />
                {order.customer.email}
                {order.customer.phone ? ` · ${order.customer.phone}` : ''}
              </p>
            </div>

            <div className="form-success__actions">
              <a className="btn btn--ink" href={mailto}>
                Email the order <ArrowRight size={14} />
              </a>
              <button type="button" className="btn" onClick={copyOrder}>
                {copied ? 'Copied' : 'Copy summary'}
              </button>
            </div>
            <p className="small muted">
              If your mail app doesn’t open, copy the summary and send it to{' '}
              <a href={`mailto:${brand.email}`}>{brand.email}</a>. Payment is arranged directly with
              Rmr Dyes — this prototype does not process cards.
            </p>
            <Link className="link-arrow" to="/shop">
              Back to the collection
            </Link>
          </div>
        </div>
      </div>
    )
  }

  if (lines.length === 0) {
    return (
      <div className="container checkout-page">
        <div className="empty-state empty-state--page">
          <p className="eyebrow eyebrow--bare">Checkout</p>
          <p className="empty-state__title">Nothing to check out yet.</p>
          <p className="small muted">Add a piece to the cart and the order form will open here.</p>
          <Link className="btn btn--ink" to="/shop">
            Browse the collection <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="container checkout-page">
      <div className="page-head page-head--plain">
        <p className="eyebrow">Checkout</p>
        <div className="page-head__row">
          <h1>Order details</h1>
          <p className="page-head__meta">Step 1 of 1 — no payment taken online</p>
        </div>
      </div>

      <div className="checkout">
        <form className="checkout__form" onSubmit={submit} noValidate>
          <section className="checkout__section">
            <h2>Contact</h2>
            <div className="form-grid">
              <Field id="name" label="Full name" error={errors.name}>
                <input
                  id="name"
                  className="input"
                  type="text"
                  autoComplete="name"
                  value={values.name}
                  onChange={set('name')}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'name-error' : undefined}
                />
              </Field>
              <Field id="email" label="Email" error={errors.email}>
                <input
                  id="email"
                  className="input"
                  type="email"
                  autoComplete="email"
                  value={values.email}
                  onChange={set('email')}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                />
              </Field>
              <Field
                id="phone"
                label="Phone (optional)"
                error={errors.phone}
                hint="Used only if the courier needs to reach you."
              >
                <input
                  id="phone"
                  className="input"
                  type="tel"
                  autoComplete="tel"
                  value={values.phone}
                  onChange={set('phone')}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'phone-error' : undefined}
                />
              </Field>
            </div>
          </section>

          <section className="checkout__section">
            <h2>Delivery</h2>
            <div className="form-grid">
              <Field id="address" label="Street address" error={errors.address} className="field--full">
                <input
                  id="address"
                  className="input"
                  type="text"
                  autoComplete="street-address"
                  value={values.address}
                  onChange={set('address')}
                  aria-invalid={Boolean(errors.address)}
                  aria-describedby={errors.address ? 'address-error' : undefined}
                />
              </Field>
              <Field id="city" label="City / town" error={errors.city}>
                <input
                  id="city"
                  className="input"
                  type="text"
                  autoComplete="address-level2"
                  value={values.city}
                  onChange={set('city')}
                  aria-invalid={Boolean(errors.city)}
                  aria-describedby={errors.city ? 'city-error' : undefined}
                />
              </Field>
              <Field id="postal" label="Postal code" error={errors.postal}>
                <input
                  id="postal"
                  className="input"
                  type="text"
                  autoComplete="postal-code"
                  value={values.postal}
                  onChange={set('postal')}
                  aria-invalid={Boolean(errors.postal)}
                  aria-describedby={errors.postal ? 'postal-error' : undefined}
                />
              </Field>
              <Field id="country" label="Country" error={errors.country}>
                <input
                  id="country"
                  className="input"
                  type="text"
                  autoComplete="country-name"
                  value={values.country}
                  onChange={set('country')}
                  aria-invalid={Boolean(errors.country)}
                  aria-describedby={errors.country ? 'country-error' : undefined}
                />
              </Field>
            </div>
          </section>

          <section className="checkout__section">
            <h2>Note to the studio</h2>
            <Field
              id="note"
              label="Optional"
              hint="Fit questions, timing, anything else we should know."
            >
              <textarea
                id="note"
                className="textarea"
                value={values.note}
                onChange={set('note')}
                rows="4"
              />
            </Field>
          </section>

          <button type="submit" className="btn btn--ink btn--wide checkout__submit">
            Prepare order — ${subtotal}
          </button>
          <p className="small muted checkout__note">
            This prepares an email to {brand.email}. No payment is processed and no card details are
            collected here.
          </p>
        </form>

        <aside className="summary checkout__summary" aria-label="Order summary">
          <h2 className="summary__title">Your order</h2>
          <ul className="checkout__lines">
            {lines.map((line) => (
              <li className="checkout__line" key={line.slug}>
                <span>
                  {line.product.name}
                  <br />
                  <span className="small muted">
                    Size {line.size} · Qty {line.qty}
                  </span>
                </span>
                <span>${line.lineTotal}</span>
              </li>
            ))}
          </ul>
          <dl className="summary__rows">
            <div>
              <dt>Subtotal</dt>
              <dd>${subtotal}</dd>
            </div>
            <div>
              <dt>Shipping</dt>
              <dd className="summary__soft">Quoted by email</dd>
            </div>
            <div className="summary__total">
              <dt>Total now</dt>
              <dd>${subtotal}</dd>
            </div>
          </dl>
          <Link className="summary__continue" to="/cart">
            Edit cart
          </Link>
        </aside>
      </div>
    </div>
  )
}
