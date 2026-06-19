'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Building2, GraduationCap, Briefcase } from 'lucide-react'

function AnimatedSection({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6 }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export default function AboutSection() {
  return (
    <section id="a-propos" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text */}
          <AnimatedSection>
            <p className="text-[#7bc618] font-bold tracking-[0.25em] text-xs uppercase mb-4">
              À PROPOS
            </p>
            <h2 className="text-[#1a2456] font-extrabold text-3xl lg:text-4xl leading-tight mb-6">
              Une expertise au service des entreprises et des talents
            </h2>
            <p className="text-gray-600 text-base leading-relaxed mb-5">
              Epsilone vous offre des formations adaptées à vos besoins afin
              d&apos;améliorer les performances des ressources humaines dans votre
              entreprise.
            </p>
            <p className="text-gray-600 text-base leading-relaxed">
              Nous collaborons avec des formateurs expérimentés et proposons un
              panel riche de solutions pour développer de nouvelles aptitudes,
              actualiser les connaissances et maîtriser les nouveaux métiers.
            </p>
          </AnimatedSection>

          {/* Right: Stats + Quality card */}
          <div className="flex flex-col gap-5">
            {/* Stats row */}
            <div className="grid grid-cols-2 gap-5">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="bg-[#1a2456] rounded-2xl p-6 text-white"
              >
                <Building2 size={32} className="text-[#7bc618] mb-4" />
                <p className="text-4xl font-extrabold">+500</p>
                <p className="text-blue-200 text-sm mt-1">Professionnels formés</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="bg-[#7bc618] rounded-2xl p-6 text-white"
              >
                <GraduationCap size={32} className="text-[#1a2456] mb-4" />
                <p className="text-4xl font-extrabold">+50</p>
                <p className="text-green-900 text-sm mt-1 font-medium">Programmes spécialisés</p>
              </motion.div>
            </div>

            {/* Quality card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="bg-gray-50 border border-gray-100 rounded-2xl p-6 flex gap-4 items-start shadow-sm"
            >
              <div className="text-[#1a2456] mt-1 flex-shrink-0">
                <Briefcase size={24} />
              </div>
              <div>
                <h3 className="text-[#1a2456] font-bold text-lg mb-2">Engagement qualité</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Nous nous engageons à fournir des solutions de formation et de
                  consulting conformes aux standards les plus élevés afin d&apos;assurer
                  la satisfaction et la performance durable de nos clients.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
