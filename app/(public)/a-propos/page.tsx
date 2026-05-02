import Link from 'next/link'

export default function AProposPage() {
  return (
    <div className="bg-white">

      {/* Header */}
      <section
        className="relative overflow-hidden text-white py-20 px-4"
        style={{ background: 'linear-gradient(135deg, #050e1f 0%, #0a1628 60%, #0c1e3a 100%)' }}
      >
        <div
          className="pointer-events-none absolute top-0 right-0 w-96 h-96 opacity-15"
          style={{ background: 'radial-gradient(circle, #2563EB, transparent)', transform: 'translate(30%, -30%)' }}
        />
        <div className="relative max-w-3xl mx-auto text-center">
          <p className="text-sm font-semibold text-blue-400 uppercase tracking-widest mb-4">Notre histoire</p>
          <h1 className="font-clash text-4xl md:text-5xl font-extrabold mb-4">À propos</h1>
          <p className="text-slate-300 text-lg max-w-xl mx-auto">
            Hirify est né d'une réalité vécue sur le terrain du recrutement en Afrique.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-20 px-4">
        <div className="max-w-3xl mx-auto space-y-8">
          <div className="rounded-2xl p-8 border border-slate-100 bg-slate-50">
            <h2 className="font-clash text-2xl font-extrabold text-[#0A1628] mb-4">Notre histoire</h2>
            <p className="text-slate-600 leading-relaxed mb-4">
              Hirify est né de l'observation directe du travail quotidien d'un cabinet de recrutement à Dakar, au Sénégal. Des équipes entières passaient leurs journées à lire manuellement des centaines de CVs pour chaque offre d'emploi — un processus épuisant, chronophage, et source d'erreurs humaines inévitables. Les meilleurs candidats étaient souvent manqués, noyés dans la masse des dossiers non qualifiés.
            </p>
            <p className="text-slate-600 leading-relaxed">
              Face à ce constat, nous avons décidé de créer un outil qui automatise entièrement cette étape : lire, filtrer, et classer les CVs grâce à l'intelligence artificielle, pour que les recruteurs puissent se concentrer sur ce qui compte vraiment — les entretiens et les relations humaines.
            </p>
          </div>

          <div
            className="rounded-2xl p-8 text-white relative overflow-hidden"
            style={{ background: 'linear-gradient(135deg, #0a1628 0%, #0f2040 100%)', border: '1px solid rgba(255,255,255,0.07)' }}
          >
            <div
              className="pointer-events-none absolute top-0 right-0 w-64 h-64 opacity-10"
              style={{ background: 'radial-gradient(circle, #3B82F6, transparent)', transform: 'translate(30%, -30%)' }}
            />
            <h2 className="relative font-clash text-2xl font-extrabold mb-4">Pourquoi l'Afrique ?</h2>
            <p className="relative text-slate-300 leading-relaxed mb-4">
              Hirify est conçu spécifiquement pour le marché africain, et plus particulièrement pour l'Afrique de l'Ouest francophone. Nous comprenons les réalités locales : la diversité des formats de CV, le volume important de candidatures pour chaque offre, et les besoins spécifiques des cabinets qui opèrent dans un contexte où chaque ressource compte.
            </p>
            <p className="relative text-slate-300 leading-relaxed">
              Toute l'interface est en français, pensée pour les professionnels du recrutement au Sénégal, en Côte d'Ivoire, et dans toute la région. Notre ambition est de rendre l'IA accessible et utile pour les entreprises africaines, sans complexité inutile.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-20 px-4 relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #050e1f 0%, #0a1628 60%, #0c1e3a 100%)' }}
      >
        <div
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[250px] opacity-20"
          style={{ background: 'radial-gradient(ellipse, #2563EB 0%, transparent 70%)' }}
        />
        <div className="relative max-w-xl mx-auto text-center">
          <h2 className="font-clash text-3xl font-extrabold text-white mb-4">Envie d'en savoir plus ?</h2>
          <p className="text-slate-400 mb-8">Discutons de votre projet autour d'une démo.</p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 text-white px-8 py-4 rounded-xl font-bold text-base transition-all duration-200 hover:opacity-90"
            style={{ background: 'linear-gradient(135deg, #2563EB, #3B82F6)', boxShadow: '0 4px 24px rgba(37,99,235,0.4)' }}
          >
            Demander une démo →
          </Link>
        </div>
      </section>

    </div>
  )
}
