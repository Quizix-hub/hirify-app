import Link from 'next/link'

const steps = [
  {
    num: '01',
    icon: '📝',
    title: 'Publiez votre offre d\'emploi',
    paragraphs: [
      'Commencez par créer une fiche de poste dans votre tableau de bord. Renseignez le titre du poste, une description détaillée, les compétences requises et le niveau d\'expérience souhaité.',
      'Plus votre description est précise, plus l\'analyse de l\'IA sera pertinente. Prenez 5 minutes pour bien rédiger votre offre — cela fera toute la différence dans la qualité du classement.',
    ],
  },
  {
    num: '02',
    icon: '📤',
    title: 'Déposez vos CVs en masse',
    paragraphs: [
      'Importez jusqu\'à 30 CVs au format PDF en une seule opération. Glissez-déposez vos fichiers ou cliquez pour les sélectionner depuis votre ordinateur.',
      'Hirify prend en charge les CVs dans n\'importe quelle langue ou format. Chaque fichier est stocké de façon sécurisée et privée, accessible uniquement par votre cabinet.',
    ],
  },
  {
    num: '03',
    icon: '✅',
    title: 'Recevez votre shortlist classée',
    paragraphs: [
      'En quelques minutes, l\'IA analyse chaque CV et génère un score de correspondance de 0 à 100. Les candidats pertinents sont classés du plus au moins adapté à votre poste.',
      'Pour chaque candidat, vous obtenez un résumé de son profil, les compétences correspondantes, les compétences manquantes, et une recommandation claire. Les profils non pertinents sont automatiquement filtrés et regroupés à part.',
    ],
  },
]

export default function CommentCaMarchePage() {
  return (
    <div className="bg-white">
      <section className="bg-[#0A1628] text-white py-16 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="font-clash text-4xl md:text-5xl font-extrabold mb-4">
            Comment ça marche
          </h1>
          <p className="text-gray-300 text-lg">
            Un processus simple en trois étapes pour transformer vos centaines de CVs en une shortlist prête à l'emploi.
          </p>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="max-w-3xl mx-auto space-y-16">
          {steps.map((step) => (
            <div key={step.num} className="flex flex-col md:flex-row gap-8 items-start">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 rounded-2xl bg-[#0A1628] flex items-center justify-center text-3xl">
                  {step.icon}
                </div>
              </div>
              <div>
                <div className="text-[#2563EB] font-extrabold text-sm mb-1 uppercase tracking-wider">
                  Étape {step.num}
                </div>
                <h2 className="font-clash text-2xl font-extrabold text-[#0A1628] mb-4">{step.title}</h2>
                {step.paragraphs.map((p, i) => (
                  <p key={i} className="text-gray-600 mb-3 leading-relaxed">{p}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 px-4 bg-[#2563EB]">
        <div className="max-w-xl mx-auto text-center">
          <h2 className="font-clash text-3xl font-extrabold text-white mb-6">
            Prêt à essayer ?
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
