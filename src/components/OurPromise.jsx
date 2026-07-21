import React, { useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger)

const cards = [
  { label: 'Corporate Hospitality', image: '/images/corporate.png', big: true },
  { label: 'Sporting Events',       image: '/images/sporting.png' },
  { label: 'Film Production',       image: '/images/film.png' },
  { label: 'Cultural Traditions',   image: '/images/cultural.png' },
  { label: 'Wedding Celebrations',  image: '/images/wedding.png' },
]

// Double Leaf SVG icon matching the reference
function DoubleLeafSVG() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Left leaf */}
      <path d="M6 28C6 21 11 13 20 13C15 20 11 24 6 28Z" stroke="#c9963a" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M6 28L12 21" stroke="#c9963a" strokeWidth="1.2" strokeLinecap="round"/>
      {/* Right leaf */}
      <path d="M13 28C13 19 19 11 28 11C23 18 19 23 13 28Z" stroke="#c9963a" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M13 28L19 21" stroke="#c9963a" strokeWidth="1.2" strokeLinecap="round"/>
    </svg>
  )
}

// Gold line ornament with diamond in the center
function LineOrnament() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', margin: '10px 0' }}>
      <div style={{ width: '36px', height: '1px', backgroundColor: '#c9963a', opacity: 0.8 }} />
      <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
        <rect x="4" y="0" width="5" height="5" transform="rotate(45 4 0)" fill="#c9963a" />
      </svg>
      <div style={{ width: '36px', height: '1px', backgroundColor: '#c9963a', opacity: 0.8 }} />
    </div>
  )
}

function ImgCard({ card, delay = 0 }) {
  const ref = useRef(null)
  useGSAP(() => {
    const el = ref.current
    gsap.fromTo(el, { opacity: 0, y: 24 }, {
      opacity: 1, y: 0, duration: 0.65, delay, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 90%', toggleActions: 'play none none none' },
    })
    const img = el.querySelector('img')
    el.addEventListener('mouseenter', () => gsap.to(img, { scale: 1.04, duration: 0.5, ease: 'power2.out' }))
    el.addEventListener('mouseleave', () => gsap.to(img, { scale: 1,    duration: 0.5, ease: 'power2.out' }))
  }, [delay])

  return (
    <div ref={ref} style={{
      position: 'relative', overflow: 'hidden', borderRadius: 2,
      aspectRatio: card.big ? '2.8 / 1' : '1.58 / 1', // Perfect landscape ratios to prevent stretching
      opacity: 0, cursor: 'pointer',
    }}>
      <img src={card.image} alt={card.label}
        style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transition: 'transform 0.5s ease' }}
      />
      {/* Subtle overlay gradient */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(to top, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.1) 40%, transparent 65%)',
      }} />
      {/* Label */}
      <p style={{
        position: 'absolute', bottom: 12, left: 14, margin: 0,
        fontFamily: 'var(--font-sans)', fontSize: '0.72rem', fontWeight: 600,
        color: 'white', letterSpacing: '0.05em',
      }}>{card.label}</p>
    </div>
  )
}

export default function OurPromise() {
  const sectionRef = useRef(null)
  const textEls = useRef([])

  useGSAP(() => {
    gsap.fromTo(textEls.current.filter(Boolean), { opacity: 0, y: 20 }, {
      opacity: 1, y: 0, duration: 0.6, stagger: 0.08, ease: 'power3.out',
      scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', toggleActions: 'play none none none' },
    })
  }, { scope: sectionRef })

  const addRef = i => el => (textEls.current[i] = el)

  return (
    <section ref={sectionRef} id="promise" style={{
      backgroundColor: 'var(--cream)',
      padding: '72px 0 80px', // Balanced padding
    }}>
      <div style={{
        width: '100%',
        paddingLeft: 'max(32px, calc((100vw - 1600px) / 2 + 32px))', // Dynamic left alignment matching navbar logo
        paddingRight: 0, // Bleeds all the way to the right viewport edge
        display: 'flex', alignItems: 'center', gap: '96px', // Increased gap to shrink right images
      }}>

        {/* ── LEFT TEXT COLUMN ─────────────────────────── */}
        <div style={{ width: '460px', flexShrink: 0 }}>

          <p ref={addRef(0)} style={{
            fontFamily: 'var(--font-sans)', fontSize: '0.86rem', fontWeight: 700,
            letterSpacing: '0.22em', color: 'var(--copper)', margin: '0 0 4px', opacity: 0,
          }}>OUR PROMISE</p>

          {/* Top Line Ornament */}
          <div ref={addRef(1)} style={{ opacity: 0 }}>
            <LineOrnament />
          </div>

          {/* Main Title */}
          <h2 ref={addRef(2)} style={{
            fontFamily: 'var(--font-display)', fontSize: '3.1rem',
            fontWeight: 700, color: 'var(--navy)', lineHeight: 1.12,
            margin: '6px 0 12px', opacity: 0,
          }}>
            We Don't Simply<br />Cater Events<span style={{ color: 'var(--copper)' }}>.</span>
          </h2>

          {/* Bottom Line Ornament */}
          <div ref={addRef(3)} style={{ opacity: 0 }}>
            <LineOrnament />
          </div>

          {/* Description Paragraphs */}
          {[
            'We create experiences that stay with your people long after the event is over.',
            'With regional culinary traditions, meticulous planning and heartfelt hospitality, we bring warmth, care and flawless execution to every occasion.',
            'From the first handshake to the final bite, our promise is simple – you and your guests feel valued, cared for and truly at home.',
          ].map((text, i) => (
            <p key={i} ref={addRef(4 + i)} style={{
              fontFamily: 'var(--font-sans)', fontSize: '1.18rem', color: '#2a2015',
              lineHeight: 1.68, marginBottom: i < 2 ? '16px' : '28px', opacity: 0,
              fontWeight: 500,
            }}>{text}</p>
          ))}

          {/* Tagline section */}
          <div ref={addRef(7)} style={{ display: 'flex', alignItems: 'center', gap: '12px', opacity: 0 }}>
            <DoubleLeafSVG />
            <div style={{ width: '1px', height: '28px', backgroundColor: 'rgba(201,150,58,0.35)' }} />
            <p style={{
              fontFamily: 'var(--font-sans)', fontSize: '0.78rem', fontWeight: 700,
              letterSpacing: '0.14em', color: 'var(--navy)', lineHeight: 1.55, margin: 0,
            }}>
              THOUGHTFUL HOSPITALITY.<br />MEMORABLE EXPERIENCES.
            </p>
          </div>
        </div>

        {/* ── RIGHT IMAGE GRID COLUMN ─────────────────── */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '6px' }}>
          {/* Top: Corporate Hospitality (Big) */}
          <ImgCard card={cards[0]} delay={0} />
          {/* Bottom: 2x2 grid */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px' }}>
            {cards.slice(1).map((c, i) => <ImgCard key={c.label} card={c} delay={i * 0.08} />)}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 960px) {
          #promise > div { flex-direction: column !important; align-items: stretch !important; padding: 0 24px !important; gap: 40px !important; }
          #promise > div > div:first-child { width: 100% !important; max-width: 480px; }
        }
      `}</style>
    </section>
  )
}
