import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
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
        <About />
      </main>
    </>
  )
}

export default App
