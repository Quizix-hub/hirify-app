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
    title: "Filtrage instantané",
    text: "L'IA élimine les profils non pertinents en quelques secondes.",
  },
  {
    icon: '🏆',
    title: "Classement automatique",
    text: 'Les candidats classés du plus au moins adapté, sans effort.',
  },
  {
    icon: '📊',
    title: "Suivi complet",
    text: "Tableau de bord du dépôt CV jusqu'à l'embauche.",
  },
]

const steps = [
  {
    num: '01',
    title: "Publiez votre offre d'emploi",
    desc: "Décrivez le poste, les compétences requises et le niveau d'expérience souhaité.",
  },
  {
    num: '02',
    title: 'Déposez vos CVs en masse',
    desc: 'Importez jusqu\'à 30 CVs au format PDF en une seule fois.',
  },
  {
    num: '03',
    title: 'Recevez votre shortlist classée',
    desc: "L'IA filtre et classe automatiquement les candidats du plus au moins adapté.",
  },
]

export default function HomePage() {
  return (
    <div className="bg-white">

      {/* ── HERO ─────────────────────────────────────────── */}
      <section
        className="relative overflow-hidden text-white py-24 px-4"
        style={{ background: 'linear-gradient(135deg, #050e1f 0%, #0a1628 50%, #0c1e3a 100%)' }}
      >
        {/* Glow blobs */}
        <div
          className="pointer-events-none absolute -top-32 -left-32 w-[480px] h-[480px] rounded-full opacity-20"
          style={{ background: 'radial-gradient(circle, #2563EB 0%, transparent 70%)' }}
        />
        <div
          className="pointer-events-none absolute -bottom-20 right-0 w-[360px] h-[360px] rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, #3B82F6 0%, transparent 70%)' }}
        />

        <div className="relative max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/15 rounded-full px-4 py-1.5 text-sm font-medium text-blue-300 mb-6 backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-blue-400 inline-block" />
              Propulsé par l'intelligence artificielle
            </div>

            <h1 className="font-clash text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6">
              Arrêtez de trier les CVs{' '}
              <span
                className="inline-block"
                style={{ background: 'linear-gradient(90deg, #60a5fa, #93c5fd)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}
              >
                manuellement.
              </span>
              <br />
              Laissez l'IA le faire.
            </h1>
            <p className="text-slate-300 text-lg md:text-xl mb-8 max-w-xl leading-relaxed">
              Déposez vos CVs, décrivez votre poste, et recevez automatiquement une liste classée de vos meilleurs candidats.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 text-white px-8 py-4 rounded-xl font-bold text-base transition-all duration-200 hover:scale-[1.02] hover:shadow-xl"
                style={{ background: 'linear-gradient(135deg, #2563EB, #3B82F6)', boxShadow: '0 4px 24px rgba(37,99,235,0.35)' }}
              >
                Demander une démo →
              </Link>
              <Link
                href="/comment-ca-marche"
                className="inline-flex items-center gap-2 bg-white/10 border border-white/15 text-white px-8 py-4 rounded-xl font-semibold text-base hover:bg-white/15 transition-colors backdrop-blur-sm"
              >
                Voir comment ça marche
              </Link>
            </div>
          </div>

          {/* Mock dashboard */}
          <div className="flex-1 w-full max-w-md">
            <div
              className="rounded-2xl p-5 border border-white/10"
              style={{ background: 'rgba(255,255,255,0.05)', backdropFilter: 'blur(12px)' }}
            >
              {/* Window bar */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-400/70" />
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-400/70" />
                  <div className="w-2.5 h-2.5 rounded-full bg-green-400/70" />
                </div>
                <span className="text-xs text-slate-400 font-medium">Shortlist — Développeur Senior</span>
              </div>
              <div className="space-y-2.5">
                {[
                  { score: 94, color: '#4ade80' },
                  { score: 87, color: '#4ade80' },
                  { score: 76, color: '#facc15' },
                  { score: 62, color: '#facc15' },
                  { score: 41, color: '#f87171' },
                ].map(({ score, color }, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 rounded-xl px-3 py-2.5"
                    style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.07)' }}
                  >
                    <div
                      className="w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs flex-shrink-0"
                      style={{ background: 'rgba(37,99,235,0.25)', color: '#93c5fd' }}
                    >
                      #{i + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="h-2 rounded-full bg-white/15 mb-1.5">
                        <div className="h-2 rounded-full" style={{ width: `${score}%`, backgroundColor: color, opacity: 0.8 }} />
                      </div>
                      <div className="h-1.5 rounded-full bg-white/10 w-2/3" />
                    </div>
                    <span className="text-xs font-bold flex-shrink-0" style={{ color }}>{score}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── PROBLEMS ─────────────────────────────────────── */}
      <section className="py-20 px-4" style={{ background: '#f8fafc' }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-sm font-semibold text-[#2563EB] uppercase tracking-widest mb-3">Le problème</p>
            <h2 className="font-clash text-3xl md:text-4xl font-extrabold text-[#0A1628] mb-4">
              Vous reconnaissez-vous ?
            </h2>
            <p className="text-slate-500 max-w-xl mx-auto">
              Les cabinets de recrutement à travers l'Afrique font face à ces défis chaque jour.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {problemCards.map((card, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-6 border border-slate-100 transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 group"
              >
                <div className="text-3xl mb-4">{card.icon}</div>
                <p className="text-[#0A1628] font-medium text-base leading-snug">{card.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SOLUTIONS ────────────────────────────────────── */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-sm font-semibold text-[#2563EB] uppercase tracking-widest mb-3">La solution</p>
            <h2 className="font-clash text-3xl md:text-4xl font-extrabold text-[#0A1628] mb-4">
              Hirify règle tout ça
            </h2>
            <p className="text-slate-500 max-w-xl mx-auto">
              Une plateforme pensée pour les réalités du continent africain.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {solutionCards.map((card, i) => (
              <div
                key={i}
                className="rounded-2xl p-7 text-white relative overflow-hidden"
                style={{
                  background: 'linear-gradient(135deg, #0a1628 0%, #0f2040 100%)',
                  border: '1px solid rgba(255,255,255,0.07)',
                }}
              >
                <div
                  className="absolute top-0 right-0 w-32 h-32 rounded-full opacity-10"
                  style={{ background: 'radial-gradient(circle, #3B82F6, transparent)', transform: 'translate(30%, -30%)' }}
                />
                <div className="text-3xl mb-4">{card.icon}</div>
                <h3 className="font-bold text-white text-base mb-2">{card.title}</h3>
                <p className="text-slate-300 text-sm leading-relaxed">{card.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ─────────────────────────────────── */}
      <section className="py-20 px-4" style={{ background: '#f8fafc' }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-sm font-semibold text-[#2563EB] uppercase tracking-widest mb-3">Processus</p>
            <h2 className="font-clash text-3xl md:text-4xl font-extrabold text-[#0A1628]">
              Comment ça marche
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step, i) => (
              <div key={step.num} className="relative">
                {/* Connector line (desktop) */}
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-6 left-full w-full h-px bg-gradient-to-r from-slate-200 to-transparent -translate-x-4 z-0" />
                )}
                <div className="relative z-10">
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center font-extrabold text-sm text-white mb-5"
                    style={{ background: 'linear-gradient(135deg, #2563EB, #3B82F6)', boxShadow: '0 4px 14px rgba(37,99,235,0.3)' }}
                  >
                    {step.num}
                  </div>
                  <h3 className="font-clash text-lg font-bold text-[#0A1628] mb-2">{step.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRICING ──────────────────────────────────────── */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-xl mx-auto text-center">
          <p className="text-sm font-semibold text-[#2563EB] uppercase tracking-widest mb-3">Tarification</p>
          <h2 className="font-clash text-3xl md:text-4xl font-extrabold text-[#0A1628] mb-4">
            Des plans adaptés à votre cabinet
          </h2>
          <p className="text-slate-500 text-base mb-8">
            Des formules flexibles pour toutes les tailles de cabinet. Contactez-nous pour une offre sur mesure.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-[#0A1628] text-white px-8 py-4 rounded-xl font-bold text-base hover:bg-[#0f2040] transition-colors"
          >
            Obtenir un devis
          </Link>
        </div>
      </section>

      {/* ── FINAL CTA ────────────────────────────────────── */}
      <section
        className="py-24 px-4 relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #050e1f 0%, #0a1628 60%, #0c1e3a 100%)' }}
      >
        <div
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] opacity-20"
          style={{ background: 'radial-gradient(ellipse, #2563EB 0%, transparent 70%)' }}
        />
        <div className="relative max-w-2xl mx-auto text-center">
          <h2 className="font-clash text-3xl md:text-4xl font-extrabold text-white mb-4">
            Prêt à transformer votre processus de recrutement ?
          </h2>
          <p className="text-slate-400 mb-8 text-base">
            Rejoignez les cabinets qui recrutent plus vite et plus intelligemment.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 text-white px-8 py-4 rounded-xl font-bold text-base transition-all duration-200 hover:scale-[1.02]"
            style={{ background: 'linear-gradient(135deg, #2563EB, #3B82F6)', boxShadow: '0 4px 24px rgba(37,99,235,0.4)' }}
          >
            Demander une démo →
          </Link>
        </div>
      </section>

    </div>
  )
}
