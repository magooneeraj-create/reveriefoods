import React, { useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger)

// ── SVG Icons for each association ──────────────────────────────────────────
const GaneshSVG = () => (
  <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
    <circle cx="22" cy="18" r="9" stroke="#1a2535" strokeWidth="1.3" fill="none"/>
    <ellipse cx="22" cy="18" rx="5" ry="7" stroke="#1a2535" strokeWidth="1" fill="none"/>
    <circle cx="18.5" cy="16" r="1.5" fill="#1a2535"/>
    <circle cx="25.5" cy="16" r="1.5" fill="#1a2535"/>
    <path d="M19 21 Q22 24 25 21" stroke="#1a2535" strokeWidth="1" fill="none"/>
    <path d="M13 14 Q11 8 15 11" stroke="#1a2535" strokeWidth="1.2" fill="none" strokeLinecap="round"/>
    <path d="M31 14 Q33 8 29 11" stroke="#1a2535" strokeWidth="1.2" fill="none" strokeLinecap="round"/>
    <path d="M16 27 Q13 34 15 38" stroke="#1a2535" strokeWidth="1.2" fill="none" strokeLinecap="round"/>
    <path d="M28 27 Q31 34 29 38" stroke="#1a2535" strokeWidth="1.2" fill="none" strokeLinecap="round"/>
  </svg>
)
const LotusSVG = () => (
  <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
    <path d="M22 36 Q14 26 10 20 Q16 18 22 12" stroke="#1a2535" strokeWidth="1.3" fill="none" strokeLinecap="round"/>
    <path d="M22 36 Q30 26 34 20 Q28 18 22 12" stroke="#1a2535" strokeWidth="1.3" fill="none" strokeLinecap="round"/>
    <path d="M22 36 Q20 24 22 12 Q24 24 22 36Z" stroke="#1a2535" strokeWidth="1" fill="none"/>
    <path d="M22 36 Q10 30 8 24 Q13 24 16 18" stroke="#1a2535" strokeWidth="1" fill="none" strokeLinecap="round"/>
    <path d="M22 36 Q34 30 36 24 Q31 24 28 18" stroke="#1a2535" strokeWidth="1" fill="none" strokeLinecap="round"/>
    <line x1="22" y1="36" x2="22" y2="42" stroke="#1a2535" strokeWidth="1.2"/>
    <line x1="16" y1="41" x2="28" y2="41" stroke="#1a2535" strokeWidth="1.2"/>
  </svg>
)
const BarsSVG = () => (
  <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
    <rect x="4"  y="30" width="6" height="10" fill="#1a2535"/>
    <rect x="13" y="22" width="6" height="18" fill="#1a2535"/>
    <rect x="22" y="14" width="6" height="26" fill="#1a2535"/>
    <rect x="31" y="6"  width="6" height="34" fill="#1a2535"/>
  </svg>
)
const SportsSVG = () => (
  <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
    <circle cx="32" cy="10" r="5" stroke="#1a2535" strokeWidth="1.5" fill="none"/>
    <path d="M10 42 L20 24 L28 32 L22 42" stroke="#1a2535" strokeWidth="1.5" fill="none" strokeLinejoin="round"/>
    <path d="M20 24 L32 16" stroke="#1a2535" strokeWidth="1.5" fill="none"/>
    <path d="M28 32 L38 24" stroke="#1a2535" strokeWidth="1.5" fill="none"/>
  </svg>
)
const DiamondSVG = () => (
  <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
    <path d="M22 6 L36 22 L22 38 L8 22 Z" stroke="#1a2535" strokeWidth="1.5" fill="none"/>
    <path d="M22 12 L30 22 L22 32 L14 22 Z" stroke="#1a2535" strokeWidth="1" fill="none"/>
    <circle cx="22" cy="22" r="2.5" fill="#1a2535"/>
  </svg>
)
const BuildingSVG = () => (
  <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
    <path d="M8 24 L22 8 L36 24" stroke="#1a2535" strokeWidth="1.5" fill="none" strokeLinejoin="round"/>
    <rect x="16" y="24" width="12" height="18" stroke="#1a2535" strokeWidth="1.3" fill="none"/>
    <rect x="7"  y="24" width="9"  height="14" stroke="#1a2535" strokeWidth="1.3" fill="none"/>
    <rect x="28" y="24" width="9"  height="14" stroke="#1a2535" strokeWidth="1.3" fill="none"/>
  </svg>
)
const FilmSVG = () => (
  <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
    <circle cx="22" cy="22" r="14" stroke="#1a2535" strokeWidth="1.5" fill="none"/>
    <circle cx="22" cy="22" r="5"  stroke="#1a2535" strokeWidth="1.3" fill="none"/>
    <rect x="6"  y="14" width="3" height="4" fill="#1a2535"/>
    <rect x="6"  y="22" width="3" height="4" fill="#1a2535"/>
    <rect x="35" y="14" width="3" height="4" fill="#1a2535"/>
    <rect x="35" y="22" width="3" height="4" fill="#1a2535"/>
  </svg>
)
const HorizonSVG = () => (
  <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
    <path d="M4 26 Q22 10 40 26" stroke="#1a2535" strokeWidth="1.8" fill="none" strokeLinecap="round"/>
    <line x1="4" y1="32" x2="40" y2="32" stroke="#1a2535" strokeWidth="1"/>
  </svg>
)
const SmileSVG = () => (
  <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
    <circle cx="15" cy="16" r="4" stroke="#1a2535" strokeWidth="1.4" fill="none"/>
    <circle cx="29" cy="16" r="4" stroke="#1a2535" strokeWidth="1.4" fill="none"/>
    <path d="M12 28 Q22 38 32 28" stroke="#1a2535" strokeWidth="1.8" fill="none" strokeLinecap="round"/>
  </svg>
)
const HandsSVG = () => (
  <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
    <path d="M10 26 Q10 14 16 14 L22 18 L28 14 Q34 14 34 26 L34 34 L10 34 Z" stroke="#1a2535" strokeWidth="1.3" fill="none"/>
    <path d="M22 18 L22 9" stroke="#1a2535" strokeWidth="1.3" fill="none"/>
    <circle cx="22" cy="7" r="3" stroke="#1a2535" strokeWidth="1" fill="none"/>
  </svg>
)
const TempleSVG = () => (
  <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
    <rect x="14" y="28" width="16" height="14" stroke="#1a2535" strokeWidth="1.3" fill="none"/>
    <path d="M8 28 L22 10 L36 28 Z" stroke="#1a2535" strokeWidth="1.3" fill="none"/>
    <path d="M16 20 L22 8 L28 20" stroke="#1a2535" strokeWidth="1" fill="none" strokeDasharray="2 1.5"/>
    <line x1="22" y1="8" x2="22" y2="4" stroke="#1a2535" strokeWidth="1"/>
    <circle cx="22" cy="3" r="2" fill="#1a2535"/>
  </svg>
)
const YatraSVG = () => (
  <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
    <path d="M18 36 L18 20 L22 12 L26 20 L26 36" stroke="#1a2535" strokeWidth="1.3" fill="none"/>
    <path d="M12 24 L32 24" stroke="#1a2535" strokeWidth="1" fill="none"/>
    <circle cx="22" cy="9" r="3.5" stroke="#1a2535" strokeWidth="1.2" fill="none"/>
    <line x1="10" y1="36" x2="34" y2="36" stroke="#1a2535" strokeWidth="1.2"/>
    <line x1="8"  y1="40" x2="36" y2="40" stroke="#1a2535" strokeWidth="0.8"/>
  </svg>
)

const HSBC_SVG = () => (
  <svg width="34" height="34" viewBox="0 0 34 34" fill="none">
    <polygon points="1,1 17,17 1,33"  fill="#c75b2a"/>
    <polygon points="1,1 17,17 33,1"  fill="#c75b2a" fillOpacity="0.7"/>
    <polygon points="33,1 17,17 33,33" fill="#c75b2a"/>
    <polygon points="1,33 17,17 33,33" fill="#c75b2a" fillOpacity="0.7"/>
  </svg>
)

const assocData = [
  { name: 'SIDDHIVINAYAK\nTRUST',       icon: <GaneshSVG /> },
  { name: 'LAXMI NARAYAN\nFOUNDATION', icon: <LotusSVG /> },
  { name: 'ARYA\nGROUPS',              icon: null, bold: 'ARYA' },
  { name: 'SPORTS\nFEDERATIONS',       icon: <SportsSVG /> },
  { name: 'Badminton Association\nof India', icon: null, bold: 'BAI.' },
  { name: 'FINANCIAL\nHUBS',           icon: <BarsSVG /> },
  { name: 'HSBC',                       icon: <HSBC_SVG />, inline: 'HSBC' },
  { name: 'SHIV KRUPA\nBANK',          icon: <DiamondSVG /> },
  { name: 'SIGNARCH\nCONSTRUCTIONS',   icon: <BuildingSVG /> },
  { name: 'BOMBAY\nTYRES',             icon: null, bold: '≡BOMBAY' },
  { name: 'SONA WINES',                icon: null, ring: 'S' },
  { name: 'BOLLYWOOD\nFILM PRODUCTIONS', icon: <FilmSVG /> },
  { name: 'HORIZON\nPRIME HOSPITAL',   icon: <HorizonSVG /> },
  { name: 'GROWING\nSMILES',           icon: <SmileSVG /> },
  { name: 'FRIENDS\nNGO',              icon: <HandsSVG /> },
  { name: 'AYYAPPA\nTEMPLE TRUST',     icon: <TempleSVG /> },
  { name: 'ITM\nEDUCATIONAL\nGROUP',  icon: null, bold: 'ITM' },
  { name: 'SAIRAAJ\nYATRA',            icon: <YatraSVG /> },
]

function AssocCard({ a, index }) {
  const ref = useRef(null)
  useGSAP(() => {
    const el = ref.current
    gsap.fromTo(el, { opacity: 0, y: 20 }, {
      opacity: 1, y: 0, duration: 0.55, delay: (index % 6) * 0.07,
      ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 92%', toggleActions: 'play none none none' },
    })
    el.addEventListener('mouseenter', () => gsap.to(el, { y: -4, duration: 0.25, ease: 'power2.out' }))
    el.addEventListener('mouseleave', () => gsap.to(el, { y: 0,  duration: 0.25, ease: 'power2.out' }))
  }, [index])

  const lines = a.name.split('\n')
  return (
    <div ref={ref} style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      padding: '20px 12px', gap: 10, cursor: 'pointer', minHeight: 120,
      backgroundColor: 'white',
      border: '1px solid rgba(26,37,53,0.05)',
      boxShadow: '0 4px 12px rgba(26,37,53,0.02)',
      transition: 'all 0.25s ease',
      opacity: 0,
    }}
    onMouseEnter={e => {
      e.currentTarget.style.borderColor = 'rgba(201,150,58,0.45)'
      e.currentTarget.style.boxShadow = '0 6px 20px rgba(201,150,58,0.08)'
    }}
    onMouseLeave={e => {
      e.currentTarget.style.borderColor = 'rgba(26,37,53,0.05)'
      e.currentTarget.style.boxShadow = '0 4px 12px rgba(26,37,53,0.02)'
    }}>

      {/* Icon area */}
      <div style={{ height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {a.icon && a.icon}
        {!a.icon && a.bold && (
          <span style={{ fontFamily: 'var(--font-sans)', fontSize: a.bold === 'BAI.' ? '1.3rem' : a.bold === 'ITM' ? '1.15rem' : '1.2rem', fontWeight: 900, color: 'var(--navy)', letterSpacing: '0.06em' }}>
            {a.bold === 'BAI.' ? <>BAI<span style={{ color: 'var(--copper)' }}>.</span></> : a.bold}
          </span>
        )}
        {!a.icon && a.inline && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <HSBC_SVG />
            <span style={{ fontFamily: 'var(--font-sans)', fontSize: '1.05rem', fontWeight: 900, color: 'var(--navy)' }}>HSBC</span>
          </div>
        )}
        {!a.icon && a.ring && (
          <div style={{ width: 40, height: 40, borderRadius: '50%', border: '1.5px solid var(--navy)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', fontWeight: 700, color: 'var(--navy)' }}>{a.ring}</span>
          </div>
        )}
      </div>

      {/* Name */}
      <div style={{ textAlign: 'center' }}>
        {lines.map((l, i) => (
          <p key={i} style={{ fontFamily: 'var(--font-sans)', fontSize: '0.6rem', fontWeight: 600, color: 'var(--navy)', letterSpacing: '0.08em', lineHeight: 1.5, margin: 0 }}>{l}</p>
        ))}
      </div>
    </div>
  )
}

function OrnamentSVG({ size = 22 }) {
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

export default function Associations() {
  const sectionRef = useRef(null)
  const headRef    = useRef([])

  useGSAP(() => {
    gsap.fromTo(headRef.current.filter(Boolean), { opacity: 0, y: 24 }, {
      opacity: 1, y: 0, duration: 0.7, stagger: 0.12, ease: 'power3.out',
      scrollTrigger: { trigger: sectionRef.current, start: 'top 82%' },
    })
  }, { scope: sectionRef })

  return (
    <section ref={sectionRef} id="network" style={{
      backgroundColor: 'var(--cream)',
      padding: '96px 0 80px',
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 48px' }}>

        {/* Heading */}
        <div style={{ textAlign: 'center', marginBottom: 56 }}>
          <h2 ref={el => (headRef.current[0] = el)} style={{
            fontFamily: 'var(--font-display)', fontSize: 'clamp(2.4rem, 5vw, 4rem)',
            fontWeight: 600, color: 'var(--navy)', letterSpacing: '-0.01em',
            marginBottom: 20, opacity: 0,
          }}>Our Associations</h2>

          <div ref={el => (headRef.current[1] = el)} style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14, marginBottom: 18, opacity: 0,
          }}>
            <div style={{ width: 56, height: 1, backgroundColor: 'var(--gold)' }} />
            <OrnamentSVG size={22} />
            <div style={{ width: 56, height: 1, backgroundColor: 'var(--gold)' }} />
          </div>

          <p ref={el => (headRef.current[2] = el)} style={{
            fontFamily: 'var(--font-sans)', fontSize: '0.82rem', color: '#5a4a3c',
            letterSpacing: '0.02em', opacity: 0,
          }}>
            Proudly associated with organisations that value trust, quality and lasting partnerships.
          </p>
        </div>

        {/* 6×3 Logo grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)' }}>
          {assocData.map((a, i) => <AssocCard key={a.name} a={a} index={i} />)}
        </div>
      </div>

      <style>{`
        @media (max-width: 960px)  { #network .logo-grid { grid-template-columns: repeat(4,1fr) !important; } }
        @media (max-width: 640px)  { #network .logo-grid { grid-template-columns: repeat(3,1fr) !important; } }
      `}</style>
    </section>
  )
}
