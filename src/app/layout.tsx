import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Epsilone Training & Consulting Institute | Formation Professionnelle en Tunisie',
  description:
    'Epsilone Training and Consulting Institute est un cabinet de formation, d\'étude et de conseil spécialisé dans le développement des compétences, l\'innovation et l\'amélioration des performances.',
  keywords: [
    'formation professionnelle',
    'consulting',
    'Tunisie',
    'Ariana',
    'développement des compétences',
    'formation entreprise',
    'ressources humaines',
    'fiscalité',
    'marchés publics',
  ],
  openGraph: {
    type: 'website',
    locale: 'fr_TN',
    url: 'https://epsilone-training.tn',
    siteName: 'Epsilone Training & Consulting Institute',
    title: 'Epsilone Training & Consulting Institute',
    description:
      'Cabinet de formation et de conseil spécialisé dans le développement des compétences et l\'amélioration des performances.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Epsilone Training & Consulting Institute',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Epsilone Training & Consulting Institute',
    description: 'Votre partenaire en formation & consulting en Tunisie.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: 'https://epsilone-training.tn',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  )
}
