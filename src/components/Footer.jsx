import { Link } from 'react-router-dom'
import { brand } from '../data/products'
import SpiralMark from './SpiralMark'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="dye-stripe" aria-hidden="true" />
      <div className="container footer-inner">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="wordmark wordmark--lg">
              <SpiralMark size={26} />
              <span>RMR DYES</span>
            </Link>
            <p className="small muted">
              Hand-dyed garments by {brand.owner}. One piece at a time, released in small batches.
            </p>
          </div>

          <div className="footer-col">
            <p className="footer-heading">Shop</p>
            <ul>
              <li>
                <Link to="/shop">All pieces</Link>
              </li>
              <li>
                <Link to="/shop?type=Short+Sleeve">Short sleeve</Link>
              </li>
              <li>
                <Link to="/shop?type=Long+Sleeve">Long sleeve</Link>
              </li>
              <li>
                <Link to="/shop?collection=Switchback">Switchback series</Link>
              </li>
              <li>
                <Link to="/shop?collection=Reverse">Reverse series</Link>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <p className="footer-heading">Brand</p>
            <ul>
              <li>
                <Link to="/about">The story</Link>
              </li>
              <li>
                <Link to="/cart">Cart</Link>
              </li>
              <li>
                <Link to="/contact">Contact</Link>
              </li>
              <li>
                <a href={brand.instagramUrl} target="_blank" rel="noreferrer noopener">
                  Instagram
                </a>
              </li>
              <li>
                <a href={brand.facebookUrl} target="_blank" rel="noreferrer noopener">
                  Facebook
                </a>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <p className="footer-heading">Enquiries</p>
            <ul>
              <li>
                <a href={`mailto:${brand.email}`}>{brand.email}</a>
              </li>
              <li>
                <a href={`tel:${brand.phone}`}>{brand.phoneDisplay}</a>
              </li>
              <li>
                <a href={brand.instagramUrl} target="_blank" rel="noreferrer noopener">
                  {brand.instagramHandle}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="small">© {new Date().getFullYear()} Rmr Dyes. All rights reserved.</p>
          <p className="small footer-note">
            Prototype build — the cart is saved in this browser. Orders and messages are prepared for
            email; no payment is taken online.
          </p>
        </div>
      </div>
    </footer>
  )
}
