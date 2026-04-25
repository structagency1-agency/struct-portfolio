import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import CaseStudies from './components/CaseStudies'
import CTA from './components/CTA'
import Contact from './components/Contact'
import BackgroundElements from './components/BackgroundElements'
import CustomCursor from './components/CustomCursor'
import Footer from './components/Footer'
import './index.css'

function App() {
  return (
    <div className="app">
      <CustomCursor />
      <BackgroundElements />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <CaseStudies />
        <CTA />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App

