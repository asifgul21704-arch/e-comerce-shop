import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { ClerkProvider } from '@clerk/clerk-react'
import { CartProvider } from './context/CartContext'
import Navbar from './components/Navbar/Navbar'
import HeroSection from './components/Hero/HeroSection'
import Cart from './components/Cart/Cart'
import Checkout from './components/Checkout/Checkout'
import About from './pages/About'
import Contact from './pages/Contact'
import Footer from './components/Footer/Footer'

const CLERK_PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY || ''

const App = () => {
  return (
    <ClerkProvider publishableKey={CLERK_PUBLISHABLE_KEY}>
      <Router>
        <CartProvider>
          <Navbar />
          <Routes>
            <Route path="/" element={<HeroSection />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
          <Footer />
          <Cart />
        </CartProvider>
      </Router>
    </ClerkProvider>
  )
}

export default App
