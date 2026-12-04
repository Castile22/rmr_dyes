import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { products } from '../data/products'
import { useLockBody } from '../lib/useLockBody'
import { ArrowRight, Close, Search } from './Icons'

export default function SearchOverlay({ open, onClose }) {
  const [query, setQuery] = useState('')
  const inputRef = useRef(null)
  const navigate = useNavigate()
  useLockBody(open)

  useEffect(() => {
    if (!open) return undefined
    setQuery('')
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 60)
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => {
      window.clearTimeout(focusTimer)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open, onClose])

  const results = useMemo(() => {
    const term = query.trim().toLowerCase()
    if (!term) return products.slice(0, 4)
    return products
      .filter((product) =>
        [product.name, product.collection, product.type, product.colourway, product.size]
          .join(' ')
          .toLowerCase()
          .includes(term),
      )
      .slice(0, 5)
  }, [query])

  if (!open) return null

  const submit = (event) => {
    event.preventDefault()
    const term = query.trim()
    navigate(term ? `/shop?q=${encodeURIComponent(term)}` : '/shop')
    onClose()
  }

  return (
    <div className="search" role="dialog" aria-modal="true" aria-label="Search Rmr Dyes">
      <button className="search__scrim" type="button" aria-label="Close search" onClick={onClose} tabIndex={-1} />
      <div className="search__panel">
        <div className="search__bar">
          <Search size={19} />
          <form onSubmit={submit} className="search__form" role="search">
            <label className="visually-hidden" htmlFor="site-search">
              Search pieces
            </label>
            <input
              id="site-search"
              ref={inputRef}
              className="search__input"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search a piece, a colour, a size…"
              autoComplete="off"
            />
            <button className="visually-hidden" type="submit">
              Search
            </button>
          </form>
          <button type="button" className="search__close" onClick={onClose} aria-label="Close search">
            <Close />
          </button>
        </div>

        <div className="search__results">
          <p className="eyebrow eyebrow--bare">{query.trim() ? `${results.length} result${results.length === 1 ? '' : 's'}` : 'All pieces'}</p>
          {results.length === 0 ? (
            <p className="search__empty">
              Nothing matches “{query.trim()}”. <Link to="/shop" onClick={onClose}>Browse all four pieces</Link>.
            </p>
          ) : (
            <ul>
              {results.map((product) => (
                <li key={product.slug}>
                  <Link className="search__result" to={`/product/${product.slug}`} onClick={onClose}>
                    <img src={`/images/${product.slug}-800.jpg`} alt="" loading="lazy" width="64" height="64" />
                    <span>
                      <strong>{product.name}</strong>
                      <small>
                        {product.collection} · Size {product.size}
                      </small>
                    </span>
                    <span className="search__price">${product.price}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="search__footer">
          <span className="small muted">Press Esc to close</span>
          <button type="button" className="link-arrow" onClick={submit}>
            See all pieces <ArrowRight size={13} />
          </button>
        </div>
      </div>
    </div>
  )
}
