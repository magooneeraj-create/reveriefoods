import React, { useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import OurPromise from './components/OurPromise'
import Associations from './components/Associations'
import Footer from './components/Footer'

gsap.registerPlugin(ScrollTrigger)

function App() {
  useEffect(() => {
    return () => ScrollTrigger.getAll().forEach(t => t.kill())
  }, [])

  return (
    <div style={{ backgroundColor: 'var(--cream)', overflowX: 'hidden' }}>
      <Navbar />
      <main>
        <Hero />
        <OurPromise />
        <Associations />
      </main>
      <Footer />
    </div>
  )
}

export default App
