'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, Send, CheckCircle } from 'lucide-react'

type FormData = {
  nom: string
  prenom: string
  email: string
  telephone: string
  message: string
}

type FormErrors = Partial<FormData>

const contactCards = [
  {
    icon: MapPin,
    title: 'Adresse',
    lines: ["19 Rue de l'enfance El Ghazela 2083", 'Ariana'],
  },
  {
    icon: Phone,
    title: 'Téléphone',
    lines: ['70 685 301', '25 415 600', '93 122 822'],
  },
  {
    icon: Mail,
    title: 'Email',
    lines: ['Epsilon.Training.Consulting@outlook.com'],
  },
]

function validate(data: FormData): FormErrors {
  const errors: FormErrors = {}
  if (!data.nom.trim()) errors.nom = 'Le nom est requis.'
  if (!data.prenom.trim()) errors.prenom = 'Le prénom est requis.'
  if (!data.email.trim()) {
    errors.email = "L'email est requis."
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = 'Email invalide.'
  }
  if (!data.telephone.trim()) {
    errors.telephone = 'Le téléphone est requis.'
  } else if (!/^[\d\s+\-()]{8,}$/.test(data.telephone)) {
    errors.telephone = 'Numéro invalide.'
  }
  if (!data.message.trim()) errors.message = 'Le message est requis.'
  return errors
}

export default function ContactSection() {
  const [formData, setFormData] = useState<FormData>({
    nom: '',
    prenom: '',
    email: '',
    telephone: '',
    message: '',
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const validationErrors = validate(formData)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }
    setLoading(true)
    try {
      const response = await fetch('https://formspree.io/f/mojzogkp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      if (response.ok) {
        setSubmitted(true)
      } else {
        alert("Erreur lors de l'envoi. Veuillez réessayer.")
      }
    } catch {
      alert('Erreur réseau. Veuillez réessayer.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section
      id="contact"
      className="py-20 lg:py-28"
      style={{ background: 'linear-gradient(135deg, #0d1b3e 0%, #1a2456 50%, #1e3a8a 100%)' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-[#7bc618] font-bold tracking-[0.3em] text-xs uppercase mb-4">
            CONTACT
          </p>
          <h2 className="text-white font-extrabold text-3xl lg:text-4xl mb-4">
            Parlons de vos projets
          </h2>
          <p className="text-blue-200 text-base max-w-xl mx-auto leading-relaxed">
            Notre équipe est à votre disposition pour répondre à vos besoins en
            formation, accompagnement et consulting.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-3 gap-5 mb-14">
          {contactCards.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="rounded-2xl p-6"
              style={{
                background: 'rgba(255,255,255,0.08)',
                border: '1px solid rgba(255,255,255,0.12)',
                backdropFilter: 'blur(8px)',
              }}
            >
              <card.icon size={28} className="text-[#7bc618] mb-4" />
              <h3 className="text-white font-bold text-lg mb-3">{card.title}</h3>
              {card.lines.map((line, j) => (
                <p key={j} className="text-blue-200 text-sm leading-relaxed break-all">
                  {line}
                </p>
              ))}
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-2xl mx-auto rounded-3xl p-8 lg:p-10"
          style={{
            background: 'rgba(255,255,255,0.07)',
            border: '1px solid rgba(255,255,255,0.12)',
            backdropFilter: 'blur(12px)',
          }}
        >
          {submitted ? (
            <div className="text-center py-10">
              <CheckCircle size={56} className="text-[#7bc618] mx-auto mb-4" />
              <h3 className="text-white font-bold text-2xl mb-2">Message envoyé !</h3>
              <p className="text-blue-200 text-sm">
                Merci pour votre message. Notre équipe vous contactera très prochainement.
              </p>
              <button
                onClick={() => {
                  setSubmitted(false)
                  setFormData({ nom: '', prenom: '', email: '', telephone: '', message: '' })
                }}
                className="mt-6 text-[#7bc618] text-sm font-semibold hover:underline"
              >
                Envoyer un autre message
              </button>
            </div>
          ) : (
            <>
              <h3 className="text-white font-bold text-xl mb-6">Envoyer un message</h3>
              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-blue-200 text-xs font-medium mb-1.5">Nom *</label>
                    <input
                      type="text"
                      name="nom"
                      value={formData.nom}
                      onChange={handleChange}
                      placeholder="Votre nom"
                      className={`w-full bg-white/10 border rounded-xl px-4 py-3 text-white placeholder-blue-300/50 text-sm focus:outline-none focus:ring-2 focus:ring-[#7bc618] transition-all ${
                        errors.nom ? 'border-red-400' : 'border-white/20'
                      }`}
                    />
                    {errors.nom && <p className="text-red-400 text-xs mt-1">{errors.nom}</p>}
                  </div>
                  <div>
                    <label className="block text-blue-200 text-xs font-medium mb-1.5">Prénom *</label>
                    <input
                      type="text"
                      name="prenom"
                      value={formData.prenom}
                      onChange={handleChange}
                      placeholder="Votre prénom"
                      className={`w-full bg-white/10 border rounded-xl px-4 py-3 text-white placeholder-blue-300/50 text-sm focus:outline-none focus:ring-2 focus:ring-[#7bc618] transition-all ${
                        errors.prenom ? 'border-red-400' : 'border-white/20'
                      }`}
                    />
                    {errors.prenom && <p className="text-red-400 text-xs mt-1">{errors.prenom}</p>}
                  </div>
                </div>

                <div>
                  <label className="block text-blue-200 text-xs font-medium mb-1.5">Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="votre@email.com"
                    className={`w-full bg-white/10 border rounded-xl px-4 py-3 text-white placeholder-blue-300/50 text-sm focus:outline-none focus:ring-2 focus:ring-[#7bc618] transition-all ${
                      errors.email ? 'border-red-400' : 'border-white/20'
                    }`}
                  />
                  {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                </div>

                <div>
                  <label className="block text-blue-200 text-xs font-medium mb-1.5">Téléphone *</label>
                  <input
                    type="tel"
                    name="telephone"
                    value={formData.telephone}
                    onChange={handleChange}
                    placeholder="+216 XX XXX XXX"
                    className={`w-full bg-white/10 border rounded-xl px-4 py-3 text-white placeholder-blue-300/50 text-sm focus:outline-none focus:ring-2 focus:ring-[#7bc618] transition-all ${
                      errors.telephone ? 'border-red-400' : 'border-white/20'
                    }`}
                  />
                  {errors.telephone && <p className="text-red-400 text-xs mt-1">{errors.telephone}</p>}
                </div>

                <div>
                  <label className="block text-blue-200 text-xs font-medium mb-1.5">Message *</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    placeholder="Décrivez votre besoin en formation ou consulting..."
                    className={`w-full bg-white/10 border rounded-xl px-4 py-3 text-white placeholder-blue-300/50 text-sm focus:outline-none focus:ring-2 focus:ring-[#7bc618] transition-all resize-none ${
                      errors.message ? 'border-red-400' : 'border-white/20'
                    }`}
                  />
                  {errors.message && <p className="text-red-400 text-xs mt-1">{errors.message}</p>}
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="flex items-center justify-center gap-2 bg-[#7bc618] text-white font-bold px-8 py-3.5 rounded-xl hover:bg-[#5a9e0f] transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed mt-2"
                >
                  {loading ? (
                    <>
                      <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                      </svg>
                      Envoi en cours...
                    </>
                  ) : (
                    <>
                      <Send size={16} />
                      Envoyer le message
                    </>
                  )}
                </button>
              </form>
            </>
          )}
        </motion.div>
      </div>
    </section>
  )
}
