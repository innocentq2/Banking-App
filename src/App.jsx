import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Features from './components/Features'
import Footer from './components/Footer'

const App = () => {
  return (
    <div className="bg-deep-black min-h-screen text-white selection:bg-neon-lime selection:text-black font-sans">
      <Navbar />
      <Hero />
      <Features />
      <Footer />
    </div>
  )
}

export default App