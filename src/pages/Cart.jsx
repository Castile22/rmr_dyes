import { Link } from 'react-router-dom'
import { ArrowRight, Close } from '../components/Icons'
import QuantityStepper from '../components/QuantityStepper'
import { useCart } from '../context/CartContext'
import { useSeo } from '../lib/useSeo'

export default function Cart() {
  const { lines, subtotal, count, updateQty, removeItem } = useCart()
  useSeo({ title: 'Cart', description: 'Your Rmr Dyes selection.' })

  return (
    <div className="container cart-page">
      <div className="page-head page-head--plain">
        <p className="eyebrow">Your selection</p>
        <div className="page-head__row">
          <h1>Cart</h1>
          <p className="page-head__meta">
            {count} {count === 1 ? 'piece' : 'pieces'}
          </p>
        </div>
      </div>

      {lines.length === 0 ? (
        <div className="empty-state empty-state--page">
          <p className="empty-state__title">Your cart is empty.</p>
          <p className="small muted">
            The current release is four hand-dyed garments, each made once.
          </p>
          <Link className="btn btn--ink" to="/shop">
            Browse the collection <ArrowRight size={14} />
          </Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-list">
            <div className="cart-list__head" aria-hidden="true">
              <span>Piece</span>
              <span>Quantity</span>
              <span>Total</span>
            </div>

            {lines.map((line) => (
              <article className="cart-row" key={line.slug}>
                <div className="cart-row__piece">
                  <Link to={`/product/${line.slug}`} className="cart-row__media">
                    <img
                      src={`/images/${line.slug}-800.jpg`}
                      alt={line.product.name}
                      width="120"
                      height="120"
                      loading="lazy"
                    />
                  </Link>
                  <div className="cart-row__text">
                    <Link to={`/product/${line.slug}`} className="cart-row__name">
                      {line.product.name}
                    </Link>
                    <p className="small muted">
                      Size {line.size} · ${line.product.price}
                    </p>
                    <p className="small muted">{line.product.colourway}</p>
                    <button
                      type="button"
                      className="cart-row__remove"
                      onClick={() => removeItem(line.slug)}
                    >
                      <Close size={11} /> Remove
                    </button>
                  </div>
                </div>

                <div className="cart-row__qty">
                  <span className="cart-row__label">Quantity</span>
                  <QuantityStepper
                    value={line.qty}
                    max={line.product.stock}
                    onChange={(next) => updateQty(line.slug, next)}
                    compact
                  />
                  <span className="cart-row__stock small muted">
                    {line.product.stock} available
                  </span>
                </div>

                <div className="cart-row__total">
                  <span className="cart-row__label">Total</span>
                  <span>${line.lineTotal}</span>
                </div>
              </article>
            ))}
          </div>

          <aside className="summary" aria-label="Order summary">
            <h2 className="summary__title">Order summary</h2>
            <dl className="summary__rows">
              <div>
                <dt>Subtotal</dt>
                <dd>${subtotal}</dd>
              </div>
              <div>
                <dt>Shipping</dt>
                <dd className="summary__soft">Arranged by email</dd>
              </div>
              <div className="summary__total">
                <dt>Total</dt>
                <dd>${subtotal}</dd>
              </div>
            </dl>
            <Link className="btn btn--ink btn--wide" to="/checkout">
              Checkout <ArrowRight size={14} />
            </Link>
            <Link className="summary__continue" to="/shop">
              Continue shopping
            </Link>
            <p className="summary__note small muted">
              Shipping is quoted once your order is confirmed — nothing is charged on this site.
            </p>
          </aside>
        </div>
      )}
    </div>
  )
}
