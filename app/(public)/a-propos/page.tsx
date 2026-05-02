import Link from 'next/link'

export default function AProposPage() {
  return (
    <div className="bg-white">
      <section className="bg-[#0A1628] text-white py-16 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="font-clash text-4xl md:text-5xl font-extrabold mb-4">À propos</h1>
          <p className="text-gray-300 text-lg">
            Hirify est né d'une réalité vécue sur le terrain du recrutement en Afrique.
          </p>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="max-w-3xl mx-auto space-y-10">
          <div className="bg-gray-50 rounded-2xl p-8">
            <h2 className="font-clash text-2xl font-extrabold text-[#0A1628] mb-4">Notre histoire</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Hirify est né de l'observation directe du travail quotidien d'un cabinet de recrutement à Dakar, au Sénégal. Des équipes entières passaient leurs journées à lire manuellement des centaines de CVs pour chaque offre d'emploi — un processus épuisant, chronophage, et source d'erreurs humaines inévitables. Les meilleurs candidats étaient souvent manqués, noyés dans la masse des dossiers non qualifiés.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Face à ce constat, nous avons décidé de créer un outil qui automatise entièrement cette étape : lire, filtrer, et classer les CVs grâce à l'intelligence artificielle, pour que les recruteurs puissent se concentrer sur ce qui compte vraiment — les entretiens et les relations humaines.
            </p>
          </div>

          <div className="bg-[#0A1628] rounded-2xl p-8 text-white">
            <h2 className="font-clash text-2xl font-extrabold mb-4">Pourquoi l'Afrique ?</h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              Hirify est conçu spécifiquement pour le marché africain, et plus particulièrement pour l'Afrique de l'Ouest francophone. Nous comprenons les réalités locales : la diversité des formats de CV, le volume important de candidatures pour chaque offre, et les besoins spécifiques des cabinets qui opèrent dans un contexte où chaque ressource compte.
            </p>
            <p className="text-gray-300 leading-relaxed">
              Toute l'interface est en français, pensée pour les professionnels du recrutement au Sénégal, en Côte d'Ivoire, et dans toute la région. Notre ambition est de rendre l'IA accessible et utile pour les entreprises africaines, sans complexité inutile.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-[#2563EB]">
        <div className="max-w-xl mx-auto text-center">
          <h2 className="font-clash text-3xl font-extrabold text-white mb-6">
            Envie d'en savoir plus ?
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
