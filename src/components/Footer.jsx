import React, { useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import {
  MapPinIcon, PhoneIcon, MailIcon, GlobeIcon,
  InstagramIcon, FacebookIcon, LinkedinIcon,
} from './Icons'

gsap.registerPlugin(ScrollTrigger)

const exploreLinks   = ['About', 'Meet Reverie', 'Experiences', 'Cuisine', 'Gallery', 'Contact']
const servicesLinks  = ['Corporate Events', 'Brand Launches', 'Live Concerts', 'Sports Events', 'Film Set Catering', 'Private Celebrations']
const approachLinks  = ['Our Promise', 'Quality & Safety', 'Sustainability', 'Our Network', 'Careers']

const contactItems = [
  { Icon: MapPinIcon, text: 'Reverie Foods, Mumbai,\nMaharashtra, India' },
  { Icon: PhoneIcon,  text: '+91 90049 11111' },
  { Icon: MailIcon,   text: 'hello@reveriefoods.in' },
  { Icon: GlobeIcon,  text: 'www.reveriefoods.in' },
]

const socialLinks = [
  { Icon: InstagramIcon, href: '#', label: 'Instagram' },
  { Icon: FacebookIcon,  href: '#', label: 'Facebook' },
  { Icon: LinkedinIcon,  href: '#', label: 'LinkedIn' },
]

// ── Ornament ──────────────────────────────────────────────────────────────────
function OrnamentSVG({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="4" stroke="#c9963a" strokeWidth="1"/>
      <line x1="12" y1="4"  x2="12" y2="0"  stroke="#c9963a" strokeWidth="1"/>
      <line x1="12" y1="24" x2="12" y2="20" stroke="#c9963a" strokeWidth="1"/>
      <line x1="4"  y1="12" x2="0"  y2="12" stroke="#c9963a" strokeWidth="1"/>
      <line x1="24" y1="12" x2="20" y2="12" stroke="#c9963a" strokeWidth="1"/>
      <rect x="10" y="10" width="4" height="4" transform="rotate(45 12 12)" fill="#c9963a" fillOpacity="0.5"/>
    </svg>
  )
}

// ── Logo ──────────────────────────────────────────────────────────────────────
function FooterLogoSVG() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '210px' }}>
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
        <text x="95" y="27" textAnchor="middle" fontFamily="Cormorant Garamond,Georgia,serif" fontSize="23" fontWeight="600" fill="white" letterSpacing="5">REVERIE</text>
        <text x="95" y="40" textAnchor="middle" fontFamily="Montserrat,sans-serif" fontSize="4.2" fontWeight="500" fill="rgba(255,255,255,0.7)" letterSpacing="1.2">WHERE EVERY MEAL BEGINS WITH A STORY</text>
      </svg>
      {/* Spaced tag below the box, outside */}
      <span style={{
        fontFamily: 'var(--font-sans)', fontSize: '0.45rem', fontWeight: 800,
        letterSpacing: '0.12em', color: 'rgba(255,255,255,0.7)', marginTop: '6px', textAlign: 'center',
      }}>
        WHERE EVERY MEAL BEGINS WITH A STORY
      </span>
    </div>
  )
}

// ── Footer column ─────────────────────────────────────────────────────────────
function FooterColumn({ title, links }) {
  return (
    <div>
      <h3 style={{ fontFamily: 'var(--font-sans)', fontSize: '0.72rem', fontWeight: 700, color: '#c9963a', letterSpacing: '0.2em', marginBottom: '14px' }}>
        {title}
      </h3>
      <div style={{ width: '24px', height: '2px', backgroundColor: '#c9963a', marginBottom: '18px' }} />
      <ul style={{ display: 'flex', flexDirection: 'column', gap: '10px', listStyle: 'none', padding: 0, margin: 0 }}>
        {links.map(link => (
          <li key={link}>
            <a
              href="#"
              style={{ fontFamily: 'var(--font-sans)', fontSize: '0.75rem', color: 'rgba(255,255,255,0.65)', textDecoration: 'none', transition: 'color 0.2s' }}
              onMouseEnter={e => (e.currentTarget.style.color = '#fff')}
              onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.65)')}
            >
              {link}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

// ── Footer ────────────────────────────────────────────────────────────────────
export default function Footer() {
  const footerRef    = useRef(null)
  const ornamentRef  = useRef(null)
  const colsRef      = useRef([])

  useGSAP(() => {
    gsap.fromTo(ornamentRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.8, scrollTrigger: { trigger: footerRef.current, start: 'top 90%' } }
    )
    gsap.fromTo(colsRef.current.filter(Boolean),
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: 'power2.out',
        scrollTrigger: { trigger: footerRef.current, start: 'top 85%' } }
    )
  }, { scope: footerRef })

  return (
    <footer ref={footerRef} id="footer" style={{ backgroundColor: 'var(--navy)' }}>

      {/* Top ornament bar */}
      <div ref={ornamentRef} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px 0', borderBottom: '1px solid rgba(201,150,58,0.2)', opacity: 0 }}>
        <div style={{ width: '60px', height: '1px', backgroundColor: 'rgba(201,150,58,0.4)' }} />
        <div style={{ margin: '0 12px' }}><OrnamentSVG size={20} /></div>
        <div style={{ width: '60px', height: '1px', backgroundColor: 'rgba(201,150,58,0.4)' }} />
      </div>

      {/* Main grid */}
      <div style={{ maxWidth: '1300px', margin: '0 auto', padding: '48px 40px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr 1.4fr', gap: '32px 28px' }}>

          {/* Brand */}
          <div ref={el => (colsRef.current[0] = el)} style={{ opacity: 0 }}>
            <FooterLogoSVG />
            <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.74rem', color: 'rgba(255,255,255,0.6)', lineHeight: 1.75, maxWidth: '220px', marginTop: '20px' }}>
              Crafting memorable experiences through authentic food, warm hospitality, and flawless execution.
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '20px' }}>
              <div style={{ width: '20px', height: '1px', backgroundColor: 'rgba(201,150,58,0.5)' }} />
              <OrnamentSVG size={14} />
              <div style={{ width: '20px', height: '1px', backgroundColor: 'rgba(201,150,58,0.5)' }} />
            </div>
          </div>

          {/* Explore */}
          <div ref={el => (colsRef.current[1] = el)} style={{ opacity: 0 }}>
            <FooterColumn title="EXPLORE" links={exploreLinks} />
          </div>

          {/* Our Services */}
          <div ref={el => (colsRef.current[2] = el)} style={{ opacity: 0 }}>
            <FooterColumn title="OUR SERVICES" links={servicesLinks} />
          </div>

          {/* Our Approach */}
          <div ref={el => (colsRef.current[3] = el)} style={{ opacity: 0 }}>
            <FooterColumn title="OUR APPROACH" links={approachLinks} />
          </div>

          {/* Get in Touch + Follow Us */}
          <div ref={el => (colsRef.current[4] = el)} style={{ opacity: 0, display: 'flex', flexDirection: 'column', gap: '32px' }}>

            <div>
              <h3 style={{ fontFamily: 'var(--font-sans)', fontSize: '0.72rem', fontWeight: 700, color: '#c9963a', letterSpacing: '0.2em', marginBottom: '14px' }}>GET IN TOUCH</h3>
              <div style={{ width: '24px', height: '2px', backgroundColor: '#c9963a', marginBottom: '18px' }} />
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '14px', listStyle: 'none', padding: 0, margin: 0 }}>
                {contactItems.map(({ Icon, text }) => (
                  <li key={text} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                    <span style={{ color: '#c9963a', flexShrink: 0, marginTop: '1px' }}>
                      <Icon size={14} />
                    </span>
                    <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.72rem', color: 'rgba(255,255,255,0.65)', lineHeight: 1.55, whiteSpace: 'pre-line' }}>
                      {text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 style={{ fontFamily: 'var(--font-sans)', fontSize: '0.72rem', fontWeight: 700, color: '#c9963a', letterSpacing: '0.2em', marginBottom: '14px' }}>FOLLOW US</h3>
              <div style={{ width: '24px', height: '2px', backgroundColor: '#c9963a', marginBottom: '18px' }} />
              <div style={{ display: 'flex', gap: '10px' }}>
                {socialLinks.map(({ Icon, href, label }) => (
                  <a key={label} href={href} aria-label={label}
                    style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '36px', height: '36px', borderRadius: '50%', border: '1px solid rgba(201,150,58,0.5)', color: 'rgba(255,255,255,0.8)', textDecoration: 'none', transition: 'all 0.25s' }}
                    onMouseEnter={e => { e.currentTarget.style.backgroundColor = 'rgba(201,150,58,0.2)'; e.currentTarget.style.borderColor = '#c9963a'; e.currentTarget.style.transform = 'scale(1.1)' }}
                    onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.borderColor = 'rgba(201,150,58,0.5)'; e.currentTarget.style.transform = 'scale(1)' }}
                  >
                    <Icon size={15} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright bar */}
      <div style={{ borderTop: '1px solid rgba(201,150,58,0.15)' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '20px 0', gap: '10px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ width: '50px', height: '1px', backgroundColor: 'rgba(201,150,58,0.3)' }} />
            <OrnamentSVG size={16} />
            <div style={{ width: '50px', height: '1px', backgroundColor: 'rgba(201,150,58,0.3)' }} />
          </div>
          <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.7rem', color: 'rgba(255,255,255,0.4)', letterSpacing: '0.05em' }}>
            © 2026 Reverie Foods All Rights Reserved.
          </p>
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          footer > div > div { grid-template-columns: 1fr 1fr 1fr !important; }
        }
        @media (max-width: 640px) {
          footer > div > div { grid-template-columns: 1fr 1fr !important; }
        }
      `}</style>
    </footer>
  )
}
