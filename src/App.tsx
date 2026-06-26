import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import AboutSection2 from '@/components/ui/about-section-2'
import { useSmoothScroll } from './hooks/useSmoothScroll'
import './index.css'

function App() {
  // Activate global smooth scrolling
  useSmoothScroll()
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <AboutSection2 />
      </main>
    </>
  )
}

export default App
