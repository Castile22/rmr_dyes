import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Close } from '../components/Icons'
import ProductCard from '../components/ProductCard'
import Reveal from '../components/Reveal'
import { collections, products, sizes, types } from '../data/products'
import { useSeo } from '../lib/useSeo'

const sortOptions = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
  { value: 'name', label: 'Name A–Z' },
]

export default function Shop() {
  const [params, setParams] = useSearchParams()
  const [filtersOpen, setFiltersOpen] = useState(false)

  const query = params.get('q') ?? ''
  const collection = params.get('collection') ?? 'All'
  const type = params.get('type') ?? 'All'
  const size = params.get('size') ?? 'All'
  const sort = params.get('sort') ?? 'featured'

  useSeo({
    title: 'Shop the collection',
    description:
      'The current Rmr Dyes release: four hand-dyed, one-of-one garments in sizes L and 2XL, from $180.',
  })

  const update = (key, value) => {
    const next = new URLSearchParams(params)
    if (!value || value === 'All') next.delete(key)
    else next.set(key, value)
    setParams(next, { replace: true })
  }

  const clearAll = () => setParams(new URLSearchParams(), { replace: true })

  const groups = [
    { key: 'collection', label: 'Series', options: ['All', ...collections], value: collection },
    { key: 'type', label: 'Cut', options: ['All', ...types], value: type },
    { key: 'size', label: 'Size', options: ['All', ...sizes], value: size },
  ]

  const countFor = (key, value) =>
    value === 'All' ? products.length : products.filter((product) => product[key] === value).length

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase()
    const list = products.filter((product) => {
      if (collection !== 'All' && product.collection !== collection) return false
      if (type !== 'All' && product.type !== type) return false
      if (size !== 'All' && product.size !== size) return false
      if (term) {
        const haystack = [product.name, product.collection, product.type, product.colourway]
          .join(' ')
          .toLowerCase()
        if (!haystack.includes(term)) return false
      }
      return true
    })

    switch (sort) {
      case 'price-asc':
        return [...list].sort((a, b) => a.price - b.price)
      case 'price-desc':
        return [...list].sort((a, b) => b.price - a.price)
      case 'name':
        return [...list].sort((a, b) => a.name.localeCompare(b.name))
      default:
        return [...list].sort((a, b) => a.order - b.order)
    }
  }, [query, collection, type, size, sort])

  const active = [
    query.trim() && { key: 'q', label: `“${query.trim()}”` },
    collection !== 'All' && { key: 'collection', label: collection },
    type !== 'All' && { key: 'type', label: type },
    size !== 'All' && { key: 'size', label: `Size ${size}` },
  ].filter(Boolean)

  return (
    <>
      <div className="page-head">
        <div className="container page-head__inner">
          <p className="eyebrow">Shop</p>
          <div className="page-head__row">
            <h1>The collection</h1>
            <p className="page-head__meta">
              {String(products.length).padStart(2, '0')} pieces · one of each · sizes L and 2XL
            </p>
          </div>
        </div>
      </div>

      <section className="shop" aria-label="Product catalogue">
        <div className="container shop__inner">
          <aside className="filters" id="filters" data-open={filtersOpen}>
            <div className="filters__head">
              <p className="eyebrow eyebrow--bare">Filter &amp; search</p>
              <button
                type="button"
                className="filters__close"
                onClick={() => setFiltersOpen(false)}
                aria-label="Close filters"
              >
                <Close size={16} />
              </button>
            </div>

            <div className="field filters__search">
              <label className="field__label" htmlFor="shop-search">
                Search
              </label>
              <input
                id="shop-search"
                className="input"
                type="search"
                value={query}
                onChange={(event) => update('q', event.target.value)}
                placeholder="Name, colour, size…"
                autoComplete="off"
              />
            </div>

            {groups.map((group) => (
              <fieldset className="filter-group" key={group.key}>
                <legend>{group.label}</legend>
                <ul>
                  {group.options.map((option) => (
                    <li key={option}>
                      <button
                        type="button"
                        className="filter-option"
                        aria-pressed={group.value === option}
                        onClick={() => update(group.key, option)}
                      >
                        <span>{option === 'All' ? 'All' : option}</span>
                        <span className="filter-option__count">
                          {String(countFor(group.key, option)).padStart(2, '0')}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </fieldset>
            ))}

            {active.length > 0 && (
              <button type="button" className="filters__clear" onClick={clearAll}>
                Clear all filters
              </button>
            )}
          </aside>

          <div className="shop__main">
            <div className="shop__bar">
              <button
                type="button"
                className="shop__filter-toggle"
                onClick={() => setFiltersOpen((open) => !open)}
                aria-expanded={filtersOpen}
                aria-controls="filters"
              >
                {filtersOpen ? 'Hide filters' : 'Filter & sort'}
                {active.length > 0 && <span className="shop__filter-count">{active.length}</span>}
              </button>

              <p className="shop__count small muted">
                {filtered.length} of {products.length} pieces
              </p>

              <div className="shop__sort">
                <label className="field__label" htmlFor="sort">
                  Sort
                </label>
                <select
                  id="sort"
                  className="select select--sm"
                  value={sort}
                  onChange={(event) => update('sort', event.target.value)}
                >
                  {sortOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {active.length > 0 && (
              <ul className="active-filters" aria-label="Active filters">
                {active.map((chip) => (
                  <li key={chip.key}>
                    <button type="button" onClick={() => update(chip.key, 'All')}>
                      {chip.label}
                      <Close size={11} />
                      <span className="visually-hidden">Remove filter</span>
                    </button>
                  </li>
                ))}
                <li>
                  <button type="button" className="active-filters__clear" onClick={clearAll}>
                    Clear
                  </button>
                </li>
              </ul>
            )}

            {filtered.length > 0 ? (
              <div className="product-grid product-grid--shop">
                {filtered.map((product, index) => (
                  <Reveal key={product.slug} delay={index * 60}>
                    <ProductCard product={product} eager={index < 2} />
                  </Reveal>
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <p className="empty-state__title">No pieces match that.</p>
                <p className="small muted">
                  {query.trim()
                    ? `Nothing in this release matches “${query.trim()}”.`
                    : 'Try removing a filter — the release is only four pieces.'}
                </p>
                <button type="button" className="btn btn--ink" onClick={clearAll}>
                  Reset filters
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
