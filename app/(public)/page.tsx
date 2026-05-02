import Link from 'next/link'

const problemCards = [
  {
    icon: '📂',
    text: 'Des centaines de CVs non pertinents qui épuisent votre équipe',
  },
  {
    icon: '🔍',
    text: 'Les bons candidats noyés sous les dossiers non qualifiés',
  },
  {
    icon: '📋',
    text: "Aucun système pour suivre qui a été contacté et qui ne l'a pas été",
  },
]

const solutionCards = [
  {
    icon: '⚡',
    text: "L'IA filtre les profils non pertinents instantanément",
  },
  {
    icon: '🏆',
    text: 'Les candidats classés du plus au moins adapté, automatiquement',
  },
  {
    icon: '📊',
    text: "Tableau de bord complet du dépôt à l'embauche",
  },
]

const steps = [
  {
    num: '01',
    title: 'Publiez votre offre d\'emploi',
    desc: 'Décrivez le poste, les compétences requises et le niveau d\'expérience souhaité.',
    icon: '📝',
  },
  {
    num: '02',
    title: 'Déposez vos CVs en masse',
    desc: 'Importez jusqu\'à 30 CVs au format PDF en une seule fois.',
    icon: '📤',
  },
  {
    num: '03',
    title: 'Recevez votre shortlist classée',
    desc: "L'IA filtre et classe automatiquement les candidats du plus au moins adapté.",
    icon: '✅',
  },
]

export default function HomePage() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="bg-[#0A1628] text-white py-20 px-4">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1">
            <h1 className="font-clash text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6">
              Arrêtez de trier les CVs manuellement.{' '}
              <span className="text-[#00C2A8]">Laissez l'IA le faire</span> en quelques minutes.
            </h1>
            <p className="text-gray-300 text-lg md:text-xl mb-8 max-w-xl">
              Déposez vos CVs, décrivez votre poste, et recevez automatiquement une liste classée de vos meilleurs candidats.
            </p>
            <Link
              href="/contact"
              className="inline-block bg-[#00C2A8] text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-[#00a893] transition-colors"
            >
              Demander une démo
            </Link>
          </div>

          {/* Mock dashboard illustration */}
          <div className="flex-1 w-full max-w-lg">
            <div className="bg-white/10 rounded-2xl p-6 border border-white/20">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
              </div>
              <div className="space-y-3">
                {[92, 85, 78, 61, 45].map((score, i) => (
                  <div key={i} className="flex items-center gap-3 bg-white/5 rounded-lg p-3">
                    <div className="w-8 h-8 rounded-full bg-[#00C2A8]/20 flex items-center justify-center text-[#00C2A8] font-bold text-sm">
                      #{i + 1}
                    </div>
                    <div className="flex-1">
                      <div className="h-2 bg-white/20 rounded-full mb-1" />
                      <div className="h-1.5 bg-white/10 rounded-full w-2/3" />
                    </div>
                    <div
                      className="text-sm font-bold"
                      style={{ color: score >= 80 ? '#4ade80' : score >= 60 ? '#facc15' : '#f87171' }}
                    >
                      {score}%
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problems */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-clash text-3xl md:text-4xl font-extrabold text-center text-[#0A1628] mb-4">
            Vous reconnaissez-vous ?
          </h2>
          <p className="text-center text-gray-500 mb-12 max-w-xl mx-auto">
            Les cabinets de recrutement africains font face à ces défis chaque jour.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {problemCards.map((card, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <div className="text-4xl mb-4">{card.icon}</div>
                <p className="text-[#0A1628] font-medium text-lg leading-snug">{card.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Solutions */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-clash text-3xl md:text-4xl font-extrabold text-center text-[#0A1628] mb-4">
            Hirify règle tout ça
          </h2>
          <p className="text-center text-gray-500 mb-12 max-w-xl mx-auto">
            Une solution pensée pour les réalités du marché africain.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {solutionCards.map((card, i) => (
              <div key={i} className="bg-[#0A1628] rounded-2xl p-6 text-white">
                <div className="text-4xl mb-4">{card.icon}</div>
                <p className="font-medium text-lg leading-snug">{card.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-clash text-3xl md:text-4xl font-extrabold text-center text-[#0A1628] mb-12">
            Comment ça marche
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step) => (
              <div key={step.num} className="text-center">
                <div className="text-5xl mb-4">{step.icon}</div>
                <div className="text-[#00C2A8] font-extrabold text-lg mb-2">{step.num}</div>
                <h3 className="font-clash text-xl font-bold text-[#0A1628] mb-3">{step.title}</h3>
                <p className="text-gray-500">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-clash text-3xl md:text-4xl font-extrabold text-[#0A1628] mb-4">Tarification</h2>
          <p className="text-gray-500 text-lg mb-8">
            Des plans flexibles adaptés à la taille et aux besoins de votre cabinet. Contactez-nous pour une offre personnalisée.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-[#0A1628] text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-[#162238] transition-colors"
          >
            Obtenir un devis
          </Link>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-4 bg-[#00C2A8]">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-clash text-3xl md:text-4xl font-extrabold text-white mb-8">
            Prêt à transformer votre processus de recrutement ?
          </h2>
          <Link
            href="/contact"
            className="inline-block bg-white text-[#0A1628] px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-100 transition-colors"
          >
            Demander une démo
          </Link>
        </div>
      </section>
    </div>
  )
}
