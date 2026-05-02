import Link from 'next/link'

const steps = [
  {
    num: '01',
    title: "Publiez votre offre d'emploi",
    paragraphs: [
      "Commencez par créer une fiche de poste dans votre tableau de bord. Renseignez le titre du poste, une description détaillée, les compétences requises et le niveau d'expérience souhaité.",
      "Plus votre description est précise, plus l'analyse de l'IA sera pertinente. Prenez 5 minutes pour bien rédiger votre offre — cela fera toute la différence dans la qualité du classement.",
    ],
  },
  {
    num: '02',
    title: 'Déposez vos CVs en masse',
    paragraphs: [
      "Importez jusqu'à 30 CVs au format PDF en une seule opération. Glissez-déposez vos fichiers ou cliquez pour les sélectionner depuis votre ordinateur.",
      "Hirify prend en charge les CVs dans n'importe quelle langue ou format. Chaque fichier est stocké de façon sécurisée et privée, accessible uniquement par votre cabinet.",
    ],
  },
  {
    num: '03',
    title: 'Recevez votre shortlist classée',
    paragraphs: [
      "En quelques minutes, l'IA analyse chaque CV et génère un score de correspondance de 0 à 100. Les candidats pertinents sont classés du plus au moins adapté à votre poste.",
      "Pour chaque candidat, vous obtenez un résumé de son profil, les compétences correspondantes, les compétences manquantes, et une recommandation claire. Les profils non pertinents sont filtrés automatiquement.",
    ],
  },
]

export default function CommentCaMarchePage() {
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
          <p className="text-sm font-semibold text-blue-400 uppercase tracking-widest mb-4">Processus</p>
          <h1 className="font-clash text-4xl md:text-5xl font-extrabold mb-4">
            Comment ça marche
          </h1>
          <p className="text-slate-300 text-lg max-w-xl mx-auto">
            Trois étapes simples pour transformer vos centaines de CVs en une shortlist prête à l'emploi.
          </p>
        </div>
      </section>

      {/* Steps */}
      <section className="py-20 px-4">
        <div className="max-w-3xl mx-auto space-y-12">
          {steps.map((step, i) => (
            <div key={step.num} className="flex flex-col md:flex-row gap-8 items-start">
              <div className="flex-shrink-0">
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center font-extrabold text-white text-base"
                  style={{ background: 'linear-gradient(135deg, #2563EB, #3B82F6)', boxShadow: '0 4px 14px rgba(37,99,235,0.3)' }}
                >
                  {step.num}
                </div>
              </div>
              <div className="flex-1 border-b border-slate-100 pb-12 last:border-0 last:pb-0">
                <p className="text-xs font-semibold text-[#2563EB] uppercase tracking-widest mb-2">Étape {i + 1}</p>
                <h2 className="font-clash text-2xl font-extrabold text-[#0A1628] mb-4">{step.title}</h2>
                {step.paragraphs.map((p, j) => (
                  <p key={j} className="text-slate-500 mb-3 leading-relaxed">{p}</p>
                ))}
              </div>
            </div>
          ))}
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
          <h2 className="font-clash text-3xl font-extrabold text-white mb-4">Prêt à essayer ?</h2>
          <p className="text-slate-400 mb-8">Rejoignez les cabinets qui recrutent plus intelligemment.</p>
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
