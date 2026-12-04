import { Link } from 'react-router-dom'
import { detailSet, imageSet } from '../data/products'
import { ArrowRight } from './Icons'

export default function ProductCard({ product, index = product.order, eager = false }) {
  const card = imageSet(product.slug, 800)
  const detail = detailSet(product.slug)

  return (
    <article className="card" style={{ '--accent': product.accent }}>
      <Link className="card__link" to={`/product/${product.slug}`}>
        <div className="card__media">
          <picture>
            <source type="image/webp" srcSet={card.webp} />
            <img
              className="card__img card__img--main"
              src={card.jpg}
              alt={product.imageAlt}
              loading={eager ? 'eager' : 'lazy'}
              decoding="async"
              width="800"
              height="800"
            />
          </picture>
          <picture className="card__alt">
            <source type="image/webp" srcSet={detail.webp} />
            <img
              src={detail.jpg}
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              width="900"
              height="900"
            />
          </picture>
          <span className="card__index">{String(index).padStart(2, '0')}</span>
          <span className="card__availability">
            <i aria-hidden="true" />
            One piece
          </span>
          <span className="card__cta">
            View piece <ArrowRight size={13} />
          </span>
        </div>
        <div className="card__meta">
          <div className="card__row">
            <h3 className="card__name">{product.name}</h3>
            <span className="card__price">${product.price}</span>
          </div>
          <p className="card__sub">
            {product.collection} series · Size {product.size}
          </p>
        </div>
      </Link>
    </article>
  )
}
