'use client'

import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export default function HeroSection() {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #0d1b3e 0%, #1a2456 40%, #1e3a8a 100%)',
      }}
    >
      {/* Background subtle dots pattern */}
      <div className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(123,198,24,0.4) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 lg:py-40 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-[#7bc618] font-bold tracking-[0.3em] text-xs uppercase mb-6"
            >
              EXCELLENCE • INNOVATION • PERFORMANCE
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-white font-extrabold text-4xl sm:text-5xl lg:text-6xl leading-tight mb-6"
            >
              Votre partenaire en{' '}
              <span className="text-white">formation &</span>
              <br />
              <span className="text-white">consulting</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="text-blue-200 text-base lg:text-lg leading-relaxed mb-10 max-w-lg"
            >
              EPSILONE TRAINING AND CONSULTING INSTITUTE est un cabinet de
              formation, d&apos;étude et de conseil spécialisé dans le développement
              des compétences, l&apos;innovation et l&apos;amélioration des performances.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="flex flex-wrap gap-4"
            >
              <button
                onClick={() => scrollTo('#formations')}
                className="inline-flex items-center gap-2 bg-[#7bc618] text-white font-bold px-7 py-3.5 rounded-full hover:bg-[#5a9e0f] transition-all duration-200 hover:shadow-lg hover:shadow-green-500/30 hover:-translate-y-0.5"
              >
                Découvrir nos formations
                <ArrowRight size={18} />
              </button>
              <button
                onClick={() => scrollTo('#contact')}
                className="inline-flex items-center gap-2 border-2 border-white/30 text-white font-semibold px-7 py-3.5 rounded-full hover:border-white hover:bg-white/10 transition-all duration-200"
              >
                Demander un devis
              </button>
            </motion.div>
          </div>

          {/* Right: Decorative card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="hidden lg:flex justify-center items-center"
          >
            <div
              className="relative w-80 h-80 rounded-3xl flex items-center justify-center"
              style={{ background: 'rgba(255,255,255,0.08)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.15)' }}
            >
              {/* Inner white card */}
              <div className="bg-white rounded-2xl w-56 h-44 flex flex-col items-center justify-center shadow-2xl gap-2 p-6">
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                  <rect width="48" height="48" rx="12" fill="#1a2456"/>
                  <path d="M24 10L12 18v12l12 8 12-8V18L24 10z" fill="#7bc618" opacity="0.9"/>
                  <path d="M24 16L17 21v8l7 4 7-4v-8L24 16z" fill="white" opacity="0.4"/>
                </svg>
                <p className="text-[#1a2456] font-bold text-sm text-center">Epsilone Training</p>
                <p className="text-[#7bc618] text-xs font-medium text-center">& Consulting Institute</p>
              </div>

              {/* Floating badge */}
              <div className="absolute -top-4 -right-4 bg-[#7bc618] text-white text-xs font-bold px-4 py-2 rounded-full shadow-lg">
                +500 formés
              </div>
              <div className="absolute -bottom-4 -left-4 bg-white text-[#1a2456] text-xs font-bold px-4 py-2 rounded-full shadow-lg">
                +50 programmes
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 60V30C240 0 480 60 720 30C960 0 1200 60 1440 30V60H0Z" fill="white"/>
        </svg>
      </div>
    </section>
  )
}
