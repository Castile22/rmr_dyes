import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { brand } from '../data/products'
import { useCart } from '../context/CartContext'
import { useLockBody } from '../lib/useLockBody'
import { Close, Menu, Search } from './Icons'
import SpiralMark from './SpiralMark'
import SearchOverlay from './SearchOverlay'

const links = [
  { to: '/shop', label: 'Shop' },
  { to: '/about', label: 'The brand' },
  { to: '/contact', label: 'Contact' },
]

export default function Header() {
  const { count, openCart } = useCart()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const location = useLocation()
  useLockBody(menuOpen)

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 6)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return undefined
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  return (
    <>
      <header className="site-header" data-scrolled={scrolled}>
        <div className="header-inner">
          <Link to="/" className="wordmark" aria-label="Rmr Dyes — home">
            <SpiralMark size={23} />
            <span>
              RMR <span className="wordmark__light">DYES</span>
            </span>
          </Link>

          <nav className="main-nav" aria-label="Primary">
            {links.map((link) => (
              <NavLink key={link.to} to={link.to}>
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="header-btn header-btn--icon"
              onClick={() => setSearchOpen(true)}
              aria-label="Search pieces"
            >
              <Search />
            </button>
            <button type="button" className="header-btn cart-trigger" onClick={openCart}>
              <span className="cart-trigger__label">Cart</span>
              <span className="cart-trigger__count">({count})</span>
            </button>
            <button
              type="button"
              className="header-btn menu-toggle"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
            >
              <Menu />
            </button>
          </div>
        </div>
      </header>

      <div className="mobile-nav" data-open={menuOpen} aria-hidden={!menuOpen}>
        <div className="mobile-nav__top">
          <span className="wordmark" aria-hidden="true">
            <SpiralMark size={22} />
            <span>RMR DYES</span>
          </span>
          <button type="button" className="mobile-nav__close" onClick={() => setMenuOpen(false)} aria-label="Close menu">
            <Close size={22} />
          </button>
        </div>
        <nav className="mobile-nav__links" aria-label="Mobile">
          {links.map((link, index) => (
            <NavLink key={link.to} to={link.to} onClick={() => setMenuOpen(false)}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              {link.label}
            </NavLink>
          ))}
        </nav>
        <div className="mobile-nav__foot">
          <p className="eyebrow eyebrow--bare">Reach the studio</p>
          <a href={`mailto:${brand.email}`}>{brand.email}</a>
          <a href={brand.instagramUrl} target="_blank" rel="noreferrer noopener">
            Instagram — {brand.instagramHandle}
          </a>
          <a href={`tel:${brand.phone}`}>{brand.phoneDisplay}</a>
        </div>
      </div>

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  )
}
