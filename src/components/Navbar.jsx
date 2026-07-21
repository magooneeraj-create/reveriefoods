import React, { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { MenuIcon, XIcon } from './Icons'

const navLinks = [
  { label: 'ABOUT', href: '#hero', targetId: 'hero' },
  { label: 'MEET REVERIE', href: '#promise', targetId: 'promise' },
  { label: 'OUR PHILOSOPHY', href: '#promise', targetId: 'promise' },
  { label: 'EXPERIENCES', href: '#promise', targetId: 'promise' },
  { label: 'CUISINE', href: '#promise', targetId: 'promise' },
  { label: 'OUR NETWORK', href: '#network', targetId: 'network' },
  { label: 'GALLERY', href: '#network', targetId: 'network' },
  { label: 'CONTACT', href: '#footer', targetId: 'footer' },
]

function ReverieLogoSVG() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <svg viewBox="0 0 190 56" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '210px', height: '62px' }}>
        {/* Outer border with concave curved corners (Bracketed cartouche shape) */}
        <path d="M 23 8 H 88 M 102 8 H 167 A 8 8 0 0 1 175 16 V 40 A 8 8 0 0 1 167 48 H 102 M 88 48 H 23 A 8 8 0 0 1 15 40 V 16 A 8 8 0 0 1 23 8" stroke="#c9963a" strokeWidth="1.2" fill="none"/>
        
        {/* Inner parallel thin line */}
        <path d="M 24 11 H 166 A 5 5 0 0 1 171 16 V 40 A 5 5 0 0 1 166 45 H 24 A 5 5 0 0 1 19 40 V 16 A 5 5 0 0 1 24 11 Z" stroke="#c9963a" strokeWidth="0.6" fill="none"/>
        
        {/* Top Ornament (Diamond Cross Flower) */}
        <g transform="translate(95, 8)">
          <circle cx="0" cy="-2.5" r="1.2" fill="#c9963a"/>
          <circle cx="0" cy="2.5" r="1.2" fill="#c9963a"/>
          <circle cx="-2.5" cy="0" r="1.2" fill="#c9963a"/>
          <circle cx="2.5" cy="0" r="1.2" fill="#c9963a"/>
          <rect x="-1" y="-1" width="2" height="2" fill="#c9963a" transform="rotate(45)"/>
        </g>

        {/* Bottom Ornament (Diamond Cross Flower) */}
        <g transform="translate(95, 48)">
          <circle cx="0" cy="-2.5" r="1.2" fill="#c9963a"/>
          <circle cx="0" cy="2.5" r="1.2" fill="#c9963a"/>
          <circle cx="-2.5" cy="0" r="1.2" fill="#c9963a"/>
          <circle cx="2.5" cy="0" r="1.2" fill="#c9963a"/>
          <rect x="-1" y="-1" width="2" height="2" fill="#c9963a" transform="rotate(45)"/>
        </g>

        {/* Inside Content */}
        <text x="95" y="27" textAnchor="middle" fontFamily="Cormorant Garamond,Georgia,serif" fontSize="23" fontWeight="600" fill="#1a2535" letterSpacing="5">REVERIE</text>
        <text x="95" y="40" textAnchor="middle" fontFamily="Montserrat,sans-serif" fontSize="4.2" fontWeight="500" fill="#1a2535" letterSpacing="1.2">WHERE EVERY MEAL BEGINS WITH A STORY</text>
      </svg>
      {/* Spaced tag below the box, outside */}
      <span style={{
        fontFamily: 'var(--font-sans)', fontSize: '0.45rem', fontWeight: 800,
        letterSpacing: '0.12em', color: '#1a2535', marginTop: '6px', textAlign: 'center',
      }}>
        WHERE EVERY MEAL BEGINS WITH A STORY
      </span>
    </div>
  )
}

export default function Navbar() {
  const navRef = useRef(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  
  const handleScroll = (e, targetId) => {
    e.preventDefault()
    const target = document.getElementById(targetId)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
    }
    setMobileOpen(false)
  }

  useEffect(() => {
    gsap.fromTo(navRef.current,
      { y: -80, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, delay: 0.2, ease: 'power3.out' }
    )
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav ref={navRef} style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
      backgroundColor: scrolled ? 'rgba(245,237,224,0.97)' : 'transparent',
      backgroundImage: scrolled 
        ? 'none' 
        : 'linear-gradient(to right, var(--cream) 44%, rgba(245,237,224,0.65) 54%, rgba(245,237,224,0.3) 100%)',
      backdropFilter: scrolled ? 'blur(12px)' : 'blur(8px)',
      borderBottom: scrolled ? '1px solid rgba(201,150,58,0.2)' : '1px solid transparent',
      boxShadow: scrolled ? '0 2px 20px rgba(0,0,0,0.06)' : 'none',
      transition: 'all 0.4s ease',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '6px 40px 6px 32px', maxWidth: '1600px', margin: '0 auto' }}>
        
        {/* Logo */}
        <a href="/" style={{ display: 'block', flexShrink: 0 }}>
          <ReverieLogoSVG />
        </a>

        {/* Desktop links */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', flexWrap: 'nowrap' }} className="nav-links">
          {navLinks.map((link) => (
            <a key={link.label} href={link.href} onClick={e => handleScroll(e, link.targetId)} style={{
              padding: '8px 9px', fontFamily: 'var(--font-sans)', fontSize: '0.66rem',
              fontWeight: 700, letterSpacing: '0.12em', color: 'var(--navy)',
              textDecoration: 'none', whiteSpace: 'nowrap', transition: 'all 0.2s ease',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.color = 'var(--copper)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.color = 'var(--navy)'
            }}>
              {link.label}
            </a>
          ))}
        </div>

        {/* CTA */}
        <a href="#footer" onClick={e => handleScroll(e, 'footer')} className="nav-cta" style={{
          padding: '10px 20px', backgroundColor: 'var(--copper)', color: 'white',
          fontFamily: 'var(--font-sans)', fontSize: '0.62rem', fontWeight: 700,
          letterSpacing: '0.15em', textDecoration: 'none', flexShrink: 0,
          transition: 'background-color 0.2s, transform 0.2s',
        }}
        onMouseEnter={e => { e.currentTarget.style.backgroundColor = '#a8421a'; e.currentTarget.style.transform = 'translateY(-1px)' }}
        onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'var(--copper)'; e.currentTarget.style.transform = 'translateY(0)' }}>
          GET IN TOUCH
        </a>

        {/* Mobile toggle */}
        <button onClick={() => setMobileOpen(!mobileOpen)} className="mobile-menu-btn"
          style={{ display: 'none', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--navy)', padding: '4px' }}>
          {mobileOpen ? <XIcon size={22} /> : <MenuIcon size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div style={{ padding: '12px 32px 24px', borderTop: '1px solid rgba(201,150,58,0.2)', backgroundColor: 'rgba(245,237,224,0.99)', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {navLinks.map(link => (
            <a key={link.label} href={link.href} onClick={e => handleScroll(e, link.targetId)}
              style={{ fontFamily: 'var(--font-sans)', fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.18em', color: 'var(--navy)', textDecoration: 'none' }}>
              {link.label}
            </a>
          ))}
          <a href="#footer" onClick={e => handleScroll(e, 'footer')}
            style={{ marginTop: '8px', padding: '12px 20px', backgroundColor: 'var(--copper)', color: 'white', fontFamily: 'var(--font-sans)', fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.18em', textDecoration: 'none', textAlign: 'center' }}>
            GET IN TOUCH
          </a>
        </div>
      )}

      <style>{`
        @media (max-width: 1024px) { .nav-links { display: none !important; } .nav-cta { display: none !important; } .mobile-menu-btn { display: block !important; } }
      `}</style>
    </nav>
  )
}
