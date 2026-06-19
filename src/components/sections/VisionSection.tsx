'use client'

import { motion } from 'framer-motion'
import { Target, Lightbulb, TrendingUp, Users } from 'lucide-react'

const values = [
  {
    icon: Target,
    title: 'Excellence',
    description: 'Nous visons les plus hauts standards de qualité dans toutes nos prestations de formation et de consulting.',
  },
  {
    icon: Lightbulb,
    title: 'Innovation',
    description: 'Nous intégrons les méthodes pédagogiques les plus modernes pour préparer les professionnels aux métiers de demain.',
  },
  {
    icon: TrendingUp,
    title: 'Performance',
    description: 'Nos programmes sont conçus pour produire des résultats mesurables et un impact durable sur les performances.',
  },
  {
    icon: Users,
    title: 'Partenariat',
    description: 'Nous construisons des relations durables avec nos clients, basées sur la confiance et l\'engagement mutuel.',
  },
]

export default function VisionSection() {
  return (
    <section id="vision" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-[#7bc618] font-bold tracking-[0.3em] text-xs uppercase mb-4">
            NOTRE VISION
          </p>
          <h2 className="text-[#1a2456] font-extrabold text-3xl lg:text-5xl leading-tight mb-6 max-w-3xl mx-auto">
            Votre partenaire pour le progrès et créateur de valeurs
          </h2>
          <p className="text-gray-500 text-base lg:text-lg max-w-2xl mx-auto leading-relaxed">
            Nous accompagnons les entreprises et les professionnels vers l&apos;excellence,
            l&apos;innovation et la performance durable grâce à des solutions modernes de
            formation et de consulting.
          </p>
        </motion.div>

        {/* Values grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((v, i) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center p-6 rounded-2xl border border-gray-100 hover:border-[#7bc618]/40 hover:shadow-md transition-all duration-200 group"
            >
              <div className="w-14 h-14 bg-[#1a2456] group-hover:bg-[#7bc618] rounded-2xl flex items-center justify-center mx-auto mb-4 transition-colors duration-200">
                <v.icon size={26} className="text-[#7bc618] group-hover:text-white transition-colors duration-200" />
              </div>
              <h3 className="text-[#1a2456] font-bold text-lg mb-3">{v.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{v.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 rounded-3xl overflow-hidden"
          style={{ background: 'linear-gradient(135deg, #0d1b3e 0%, #1a2456 60%, #1e3a8a 100%)' }}
        >
          <div className="px-8 py-10 lg:px-16 lg:py-14 text-center">
            <p className="text-[#7bc618] font-bold tracking-widest text-xs uppercase mb-3">Notre engagement</p>
            <h3 className="text-white font-extrabold text-2xl lg:text-3xl mb-4">
              Former aujourd&apos;hui les leaders de demain
            </h3>
            <p className="text-blue-200 max-w-xl mx-auto text-sm leading-relaxed mb-8">
              Chaque programme que nous développons est pensé pour répondre aux défis
              concrets du marché et préparer les professionnels à exceller dans leurs domaines.
            </p>
            <button
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-[#7bc618] text-white font-bold px-8 py-3 rounded-full hover:bg-[#5a9e0f] transition-all duration-200"
            >
              Démarrer avec nous
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
