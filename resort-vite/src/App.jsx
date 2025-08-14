import React from 'react'
import './index.css'
import Header from './components/Header'
import Hero from './components/Hero'
import Rooms from './components/Rooms'
import Amenities from './components/Amenities'
import Services from './components/Services'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <Rooms />
      <Amenities />
      <Services />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  )
}

export default App