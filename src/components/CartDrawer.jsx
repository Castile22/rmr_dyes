import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useLockBody } from '../lib/useLockBody'
import { ArrowRight, Close } from './Icons'
import QuantityStepper from './QuantityStepper'
import SpiralMark from './SpiralMark'

export default function CartDrawer() {
  const { isOpen, closeCart, lines, subtotal, count, updateQty, removeItem } = useCart()
  const closeRef = useRef(null)
  useLockBody(isOpen)

  useEffect(() => {
    if (!isOpen) return undefined
    closeRef.current?.focus()
    const onKeyDown = (event) => {
      if (event.key === 'Escape') closeCart()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [isOpen, closeCart])

  return (
    <div className="drawer" data-open={isOpen} aria-hidden={!isOpen}>
      <button type="button" className="drawer__scrim" onClick={closeCart} aria-label="Close cart" tabIndex={-1} />
      <aside className="drawer__panel" role="dialog" aria-modal="true" aria-label="Shopping cart">
        <div className="drawer__head">
          <h2 className="drawer__title">
            Cart <span>({count})</span>
          </h2>
          <button ref={closeRef} type="button" className="drawer__close" onClick={closeCart} aria-label="Close cart">
            <Close />
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="drawer__empty">
            <SpiralMark size={46} />
            <p className="drawer__empty-title">Your cart is empty.</p>
            <p className="small muted">Four pieces are available in this release.</p>
            <Link to="/shop" className="btn btn--ink" onClick={closeCart}>
              Browse the collection
            </Link>
          </div>
        ) : (
          <>
            <ul className="drawer__lines">
              {lines.map((line) => (
                <li key={line.slug} className="cart-line">
                  <Link to={`/product/${line.slug}`} onClick={closeCart} className="cart-line__media">
                    <img src={`/images/${line.slug}-800.jpg`} alt={line.product.name} width="84" height="84" />
                  </Link>
                  <div className="cart-line__body">
                    <div className="cart-line__top">
                      <Link to={`/product/${line.slug}`} onClick={closeCart} className="cart-line__name">
                        {line.product.name}
                      </Link>
                      <button
                        type="button"
                        className="cart-line__remove"
                        onClick={() => removeItem(line.slug)}
                        aria-label={`Remove ${line.product.name} from cart`}
                      >
                        Remove
                      </button>
                    </div>
                    <p className="cart-line__meta">
                      Size {line.size} · {line.product.colourway}
                    </p>
                    <div className="cart-line__bottom">
                      <QuantityStepper
                        value={line.qty}
                        max={line.product.stock}
                        onChange={(next) => updateQty(line.slug, next)}
                        label="Quantity"
                        compact
                      />
                      <span className="cart-line__price">${line.lineTotal}</span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="drawer__foot">
              <div className="drawer__row">
                <span>Subtotal</span>
                <span className="drawer__total">${subtotal}</span>
              </div>
              <p className="small muted">
                One-of-one pieces. Each garment is listed with its only available size.
              </p>
              <Link to="/checkout" className="btn btn--ink btn--wide" onClick={closeCart}>
                Checkout <ArrowRight size={14} />
              </Link>
              <Link to="/cart" className="drawer__view" onClick={closeCart}>
                View full cart
              </Link>
            </div>
          </>
        )}
      </aside>
    </div>
  )
}
