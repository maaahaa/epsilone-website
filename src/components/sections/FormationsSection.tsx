'use client'

import { motion } from 'framer-motion'

const formations = [
  { id: 1, title: 'Réglementation des marchés publics' },
  { id: 2, title: 'Maîtrise de la plateforme TUNEPS' },
  { id: 3, title: 'Banque, Assurance & Bourse' },
  { id: 4, title: 'Comptabilité et Finance' },
  { id: 5, title: 'Gestion des Ressources Humaines' },
  { id: 6, title: 'Fiscalité & Audit' },
  { id: 7, title: 'Commerce International & Douane' },
  { id: 8, title: 'Lean Management' },
  { id: 9, title: 'Conduite du changement' },
  { id: 10, title: 'Contrôle de gestion & Performance' },
  { id: 11, title: 'Management des projets' },
  { id: 12, title: 'Intelligence Artificielle (IA)' },
]

export default function FormationsSection() {
  return (
    <section id="formations" className="py-20 lg:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-[#7bc618] font-bold tracking-[0.3em] text-xs uppercase mb-4">
            NOS FORMATIONS
          </p>
          <h2 className="text-[#1a2456] font-extrabold text-3xl lg:text-4xl mb-5">
            Des solutions adaptées aux défis du marché
          </h2>
          <p className="text-gray-500 text-base max-w-2xl mx-auto leading-relaxed">
            Nous proposons des formations professionnelles innovantes destinées aux
            entreprises, institutions et professionnels souhaitant renforcer leurs
            compétences et améliorer leurs performances.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {formations.map((f, i) => (
            <motion.div
              key={f.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-1 border border-gray-100 group cursor-pointer"
            >
              <div className="w-11 h-11 bg-[#1a2456] rounded-xl flex items-center justify-center mb-5 group-hover:bg-[#7bc618] transition-colors duration-200">
                <span className="text-white font-bold text-sm">{f.id}</span>
              </div>
              <h3 className="text-[#1a2456] font-bold text-base leading-snug">
                {f.title}
              </h3>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-12"
        >
          <button
            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-[#1a2456] text-white font-bold px-8 py-3.5 rounded-full hover:bg-[#0d1435] transition-all duration-200 hover:shadow-lg"
          >
            Nous contacter pour plus d&apos;informations
          </button>
        </motion.div>
      </div>
    </section>
  )
}
