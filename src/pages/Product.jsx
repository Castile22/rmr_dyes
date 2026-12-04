import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowRight } from '../components/Icons'
import ProductCard from '../components/ProductCard'
import QuantityStepper from '../components/QuantityStepper'
import Reveal from '../components/Reveal'
import { brand, care, detailSet, getProduct, imageSet, relatedProducts } from '../data/products'
import { useCart } from '../context/CartContext'
import { useSeo } from '../lib/useSeo'

export default function Product() {
  const { slug } = useParams()
  const product = getProduct(slug)
  const { addItem } = useCart()
  const [size, setSize] = useState(product?.sizes?.[0] ?? '')
  const [qty, setQty] = useState(1)

  useSeo({
    title: product ? product.name : 'Piece not found',
    description: product
      ? `${product.name} — $${product.price}. ${product.short} Hand-dyed by ${brand.owner}, one piece in size ${product.size}.`
      : 'This piece is no longer in the release.',
  })

  useEffect(() => {
    setSize(product?.sizes?.[0] ?? '')
    setQty(1)
  }, [slug, product])

  if (!product) {
    return (
      <div className="container section empty-state">
        <p className="eyebrow eyebrow--bare">404</p>
        <p className="empty-state__title">That piece isn’t here.</p>
        <p className="small muted">It may have sold, or the link may be wrong.</p>
        <Link className="btn btn--ink" to="/shop">
          Back to the collection
        </Link>
      </div>
    )
  }

  const full = imageSet(product.slug, 1400)
  const small = imageSet(product.slug, 800)
  const detail = detailSet(product.slug)
  const related = relatedProducts(product.slug, 3)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description[0],
    image: [full.jpg],
    brand: { '@type': 'Brand', name: brand.name },
    offers: {
      '@type': 'Offer',
      price: product.price,
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
      itemCondition: 'https://schema.org/NewCondition',
    },
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="container">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link to="/shop">Shop</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{product.name}</span>
        </nav>
      </div>

      <article className="pdp container" style={{ '--accent': product.accent }}>
        <div className="pdp__media">
          <figure className="pdp__frame">
            <picture>
              <source
                type="image/webp"
                srcSet={`${small.webp} 800w, ${full.webp} 1400w`}
                sizes="(max-width: 900px) 100vw, 56vw"
              />
              <img
                src={full.jpg}
                srcSet={`${small.jpg} 800w, ${full.jpg} 1400w`}
                sizes="(max-width: 900px) 100vw, 56vw"
                alt={product.imageAlt}
                width="1400"
                height="1400"
                fetchpriority="high"
                decoding="async"
              />
            </picture>
            <figcaption className="pdp__fig">
              <span>Front · photographed flat</span>
              <span>
                {String(product.order).padStart(2, '0')} / 04
              </span>
            </figcaption>
          </figure>

          <figure className="pdp__frame pdp__frame--detail">
            <picture>
              <source type="image/webp" srcSet={detail.webp} />
              <img
                src={detail.jpg}
                alt={`Close crop of the dye work on the ${product.name}.`}
                width="900"
                height="900"
                loading="lazy"
                decoding="async"
              />
            </picture>
            <figcaption className="pdp__fig">
              <span>Dye detail</span>
              <span>{product.colourway}</span>
            </figcaption>
          </figure>
        </div>

        <div className="pdp__info">
          <p className="eyebrow">
            {product.collection} series · {product.type}
          </p>
          <h1 className="pdp__title">{product.name}</h1>

          <div className="pdp__price-row">
            <span className="pdp__price">${product.price}</span>
            <span className="pdp__stock">
              <i aria-hidden="true" /> One piece · Size {product.size}
            </span>
          </div>

          <div className="pdp__desc">
            {product.description.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>

          <div className="pdp__options">
            <div className="option">
              <p className="option__label">Colourway</p>
              <div className="swatches">
                {product.swatches.map((swatch) => (
                  <span
                    className="swatch"
                    key={swatch.name}
                    style={{ '--swatch': swatch.hex }}
                    title={swatch.name}
                  >
                    <span className="visually-hidden">{swatch.name}</span>
                  </span>
                ))}
              </div>
              <p className="field__hint">
                {product.colourway} — only the colourway photographed is available.
              </p>
            </div>

            <fieldset className="option">
              <legend className="option__label">Size</legend>
              <div className="size-list">
                {product.sizes.map((option) => (
                  <label className="size-option" key={option} data-selected={size === option}>
                    <input
                      type="radio"
                      name="size"
                      value={option}
                      checked={size === option}
                      onChange={() => setSize(option)}
                    />
                    <span>{option}</span>
                  </label>
                ))}
              </div>
              <p className="field__hint">One piece was dyed in this size — no other sizes exist.</p>
            </fieldset>

            <div className="option option--qty">
              <p className="option__label">Quantity</p>
              <div className="qty-row">
                <QuantityStepper
                  value={qty}
                  max={product.stock}
                  onChange={(next) => setQty(Math.min(next, product.stock))}
                />
                <span className="small muted">
                  {product.stock === 1 ? 'Single piece available' : `${product.stock} available`}
                </span>
              </div>
            </div>
          </div>

          <button
            type="button"
            className="btn btn--ink btn--wide pdp__add"
            onClick={() => addItem(product, { size, color: product.colourway })}
          >
            Add to cart — ${product.price * qty}
          </button>

          <p className="notice pdp__notice">
            One-of-one garment. Adding it to the cart holds nothing — your order is confirmed by
            email after checkout.
          </p>

          <div className="accordions">
            <details className="accordion" open>
              <summary>Details</summary>
              <dl className="spec-list">
                {product.details.map(([label, value]) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            </details>
            <details className="accordion">
              <summary>Care</summary>
              <div className="accordion__body">
                <p>{care}</p>
              </div>
            </details>
            <details className="accordion">
              <summary>Enquiries</summary>
              <div className="accordion__body">
                <p>
                  Questions about fit, the dye or a custom piece?{' '}
                  <Link to="/contact">Write to the studio</Link> or email{' '}
                  <a href={`mailto:${brand.email}`}>{brand.email}</a>.
                </p>
              </div>
            </details>
          </div>
        </div>
      </article>

      <section className="section section--ruled related" aria-labelledby="related-title">
        <div className="container">
          <Reveal className="section-head">
            <div>
              <p className="eyebrow">Also in the release</p>
              <h2 id="related-title">
                Three more <em>one-of-ones</em>.
              </h2>
            </div>
            <Link className="link-arrow" to="/shop">
              Shop all <ArrowRight size={13} />
            </Link>
          </Reveal>
          <div className="product-grid product-grid--three">
            {related.map((item, index) => (
              <Reveal key={item.slug} delay={index * 70}>
                <ProductCard product={item} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
