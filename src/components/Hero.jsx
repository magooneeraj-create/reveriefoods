import React, { useRef } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'

export default function Hero() {
  const wrapRef    = useRef(null)
  const tagRef     = useRef(null)
  const h1aRef     = useRef(null)
  const h1bRef     = useRef(null)
  const lineRef    = useRef(null)
  const bodyRef    = useRef(null)
  const btnRef     = useRef(null)
  const scrollRef  = useRef(null)
  const photoRef   = useRef(null)

  useGSAP(() => {
    const tl = gsap.timeline({ delay: 0.5 })
    tl.fromTo(tagRef.current,   { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' })
      .fromTo(h1aRef.current,   { opacity: 0, y: 32 }, { opacity: 1, y: 0, duration: 0.75, ease: 'power3.out' }, '-=0.3')
      .fromTo(h1bRef.current,   { opacity: 0, y: 32 }, { opacity: 1, y: 0, duration: 0.75, ease: 'power3.out' }, '-=0.55')
      .fromTo(lineRef.current,  { scaleX: 0 },         { scaleX: 1, duration: 0.5, ease: 'power2.out', transformOrigin: 'left' }, '-=0.3')
      .fromTo(bodyRef.current,  { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }, '-=0.15')
      .fromTo(btnRef.current,   { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }, '-=0.15')
      .fromTo(scrollRef.current,{ opacity: 0 },        { opacity: 1, duration: 0.4 }, '-=0.1')
      .fromTo(photoRef.current, { opacity: 0, x: 40 }, { opacity: 1, x: 0, duration: 1.0, ease: 'power3.out' }, 0.5)

    // Pulsing scroll line
    gsap.to('.scroll-pulse', { y: 6, repeat: -1, yoyo: true, duration: 1.2, ease: 'sine.inOut', delay: 1.5 })
  }, { scope: wrapRef })

  return (
    <section id="hero" ref={wrapRef} style={{
      minHeight: '100vh',
      display: 'flex',
      backgroundColor: 'var(--cream)',
      overflow: 'hidden',
    }}>

      {/* ── LEFT PANEL ─────────────────────────────────── */}
      <div style={{
        width: '44%',
        minWidth: '320px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '130px 56px 100px 64px',
        position: 'relative',
        flexShrink: 0,
      }}>
        {/* Tagline */}
        <p ref={tagRef} style={{
          fontFamily: 'var(--font-sans)', fontSize: '0.62rem', fontWeight: 600,
          letterSpacing: '0.28em', color: 'var(--navy)', marginBottom: '32px', opacity: 0,
        }}>
          WHERE EVERY MEAL BEGINS WITH A STORY
        </p>

        {/* Headline */}
        <h1 ref={h1aRef} style={{
          fontFamily: 'var(--font-display)', fontSize: 'clamp(2.6rem, 4.2vw, 4.1rem)',
          fontWeight: 700, color: 'var(--navy)', lineHeight: 1.08, margin: 0, opacity: 0,
        }}>
          Where Every Meal
        </h1>
        <h1 ref={h1bRef} style={{
          fontFamily: 'var(--font-display)', fontSize: 'clamp(2.6rem, 4.2vw, 4.1rem)',
          fontWeight: 700, color: 'var(--navy)', lineHeight: 1.08, margin: '0 0 20px 0', opacity: 0,
        }}>
          Begins With A Story<span style={{ color: 'var(--copper)' }}>.</span>
        </h1>

        {/* Copper rule */}
        <div ref={lineRef} style={{
          width: 60, height: 2.5, backgroundColor: 'var(--copper)',
          marginBottom: 24, transform: 'scaleX(0)',
        }} />

        {/* Body */}
        <p ref={bodyRef} style={{
          fontFamily: 'var(--font-sans)', fontSize: '1.18rem', fontWeight: 500,
          color: '#2a2015', lineHeight: 1.68, maxWidth: 420, marginBottom: 36, opacity: 0,
        }}>
          From intimate celebrations and corporate gatherings
          to sporting arenas, film sets and cultural festivals
          across India, Reverie brings together regional
          culinary traditions, thoughtful hospitality and
          the people who make every event memorable.
        </p>

        {/* CTA */}
        <div ref={btnRef} style={{ opacity: 0 }}>
          <a href="#promise" onClick={e => { e.preventDefault(); document.getElementById('promise')?.scrollIntoView({ behavior: 'smooth' }); }} style={{
            display: 'inline-block', padding: '14px 30px',
            backgroundColor: 'var(--copper)', color: 'white',
            fontFamily: 'var(--font-sans)', fontSize: '0.68rem', fontWeight: 700,
            letterSpacing: '0.18em', textDecoration: 'none',
            boxShadow: '0 6px 24px rgba(199,91,42,0.28)',
            transition: 'background-color 0.2s, transform 0.2s',
          }}
          onMouseEnter={e => { e.currentTarget.style.backgroundColor = '#a8421a'; e.currentTarget.style.transform = 'translateY(-2px)' }}
          onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'var(--copper)'; e.currentTarget.style.transform = 'translateY(0)' }}>
            DISCOVER REVERIE
          </a>
        </div>

        {/* Scroll indicator */}
        <div ref={scrollRef} onClick={() => document.getElementById('promise')?.scrollIntoView({ behavior: 'smooth' })} style={{
          position: 'absolute', bottom: 36, left: 64,
          display: 'flex', alignItems: 'center', gap: 12, opacity: 0,
          cursor: 'pointer',
        }}>
          <div className="scroll-pulse" style={{
            width: 1.5, height: 44, backgroundColor: 'var(--copper)',
            borderRadius: 1,
          }} />
          <p style={{
            fontFamily: 'var(--font-sans)', fontSize: '0.6rem', fontWeight: 600,
            letterSpacing: '0.22em', color: 'var(--navy)', margin: 0,
          }}>SCROLL TO DISCOVER</p>
        </div>
      </div>

      {/* ── RIGHT PHOTO ────────────────────────────────── */}
      <div ref={photoRef} style={{ flex: 1, position: 'relative', overflow: 'hidden', opacity: 0 }}>
        <img
          src="/images/hero.png"
          alt="Indian family feeding elephant at a cultural celebration"
          style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top', display: 'block' }}
        />
        {/* cream blend on left edge */}
        <div style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          background: 'linear-gradient(to right, var(--cream) 0%, rgba(245,237,224,0.85) 4%, rgba(245,237,224,0.2) 8%, transparent 12%)',
        }} />
      </div>

      <style>{`
        @media (max-width: 900px) {
          #hero { flex-direction: column !important; }
          #hero > div:first-child { width: 100% !important; min-width: unset !important; padding: 48px 32px 80px !important; }
          #hero > div:last-child { height: 56vw !important; min-height: 280px !important; }
        }
      `}</style>
    </section>
  )
}
