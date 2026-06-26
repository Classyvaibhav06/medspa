import React, { useState } from 'react'
import './Navbar.css'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="navbar" id="navbar">
      {/* Logo */}
      <a href="/" className="navbar__logo" id="nav-logo">
        Brandly
      </a>

      {/* Desktop Nav Links */}
      <ul className={`navbar__links ${menuOpen ? 'navbar__links--open' : ''}`} id="nav-links">
        {['About', 'Features', 'Pricing', 'FAQ', 'Help'].map((link) => (
          <li key={link}>
            <a href={`#${link.toLowerCase()}`} className="navbar__link">
              {link}
            </a>
          </li>
        ))}
      </ul>

      {/* Auth Buttons */}
      <div className="navbar__auth" id="nav-auth">
        <a href="#signup" className="navbar__btn navbar__btn--ghost" id="nav-signup">
          Sign Up
        </a>
        <a href="#login" className="navbar__btn navbar__btn--solid" id="nav-login">
          Log In
        </a>
      </div>

      {/* Hamburger */}
      <button
        className="navbar__hamburger"
        id="nav-hamburger"
        aria-label="Toggle menu"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span />
        <span />
        <span />
      </button>
    </nav>
  )
}

export default Navbar
