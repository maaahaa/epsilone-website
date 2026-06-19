'use client'

import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { href: '#a-propos', label: 'À propos' },
  { href: '#formations', label: 'Formations' },
  { href: '#vision', label: 'Vision' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = (href: string) => {
    setIsOpen(false)
    const el = document.querySelector(href)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-md' : 'bg-white shadow-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <button
            onClick={() => handleNavClick('#hero')}
            className="flex items-center gap-3 group"
            aria-label="Accueil Epsilone"
          >
            <div className="w-10 h-10 bg-[#1a2456] rounded-lg flex items-center justify-center flex-shrink-0">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M12 2L4 7v10l8 5 8-5V7L12 2z" fill="#7bc618" opacity="0.9"/>
                <path d="M12 6L7 9v6l5 3 5-3V9L12 6z" fill="white" opacity="0.3"/>
              </svg>
            </div>
            <div>
              <div className="font-bold text-[#1a2456] text-sm leading-tight tracking-wide">
                EPSILONE TRAINING
              </div>
              <div className="text-[#7bc618] text-[10px] font-medium tracking-widest uppercase">
                & Consulting Institute
              </div>
            </div>
          </button>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="text-[#1a2456] font-medium text-sm hover:text-[#7bc618] transition-colors duration-200 relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#7bc618] group-hover:w-full transition-all duration-200" />
              </button>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <button
              onClick={() => handleNavClick('#contact')}
              className="bg-[#1a2456] text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-[#0d1435] transition-all duration-200 hover:shadow-lg hover:shadow-navy-900/20"
            >
              Nous contacter
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-[#1a2456] hover:bg-gray-100 rounded-lg transition-colors"
            aria-label="Menu"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          isOpen ? 'max-h-80 border-t border-gray-100' : 'max-h-0'
        }`}
      >
        <div className="bg-white px-4 py-4 flex flex-col gap-1">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNavClick(link.href)}
              className="text-left text-[#1a2456] font-medium py-3 px-3 rounded-lg hover:bg-gray-50 hover:text-[#7bc618] transition-colors duration-200 text-sm"
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => handleNavClick('#contact')}
            className="mt-2 bg-[#1a2456] text-white px-6 py-3 rounded-full text-sm font-semibold text-center hover:bg-[#0d1435] transition-colors"
          >
            Nous contacter
          </button>
        </div>
      </div>
    </nav>
  )
}
