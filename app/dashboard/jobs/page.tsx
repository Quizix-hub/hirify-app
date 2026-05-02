import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'

export default async function JobsPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data: profile } = await supabase
    .from('profiles')
    .select('company_id')
    .eq('id', user.id)
    .single()

  const { data: jobs } = await supabase
    .from('job_postings')
    .select('*')
    .eq('company_id', profile?.company_id)
    .order('created_at', { ascending: false })

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-clash text-2xl md:text-3xl font-extrabold text-[#0A1628]">
          Offres d'emploi
        </h1>
        <Link
          href="/dashboard/jobs/new"
          className="bg-[#00C2A8] text-white px-5 py-2.5 rounded-xl font-semibold text-sm hover:bg-[#00a893] transition-colors"
        >
          + Nouvelle offre
        </Link>
      </div>

      {jobs && jobs.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {jobs.map((job) => (
            <div key={job.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <div className="flex items-start justify-between mb-3">
                <h2 className="font-semibold text-[#0A1628] text-lg">{job.title}</h2>
                <span
                  className={`text-xs font-semibold px-2.5 py-1 rounded-full flex-shrink-0 ml-3 ${
                    job.status === 'active'
                      ? 'bg-green-100 text-green-700'
                      : 'bg-gray-100 text-gray-600'
                  }`}
                >
                  {job.status === 'active' ? 'Actif' : 'Fermé'}
                </span>
              </div>
              <p className="text-sm text-gray-500 mb-1">
                Créé le {new Date(job.created_at).toLocaleDateString('fr-FR')}
              </p>
              {job.location && (
                <p className="text-sm text-gray-500 mb-4">📍 {job.location}</p>
              )}
              <div className="flex gap-2 flex-wrap mt-4">
                <Link
                  href={`/dashboard/jobs/${job.id}/candidates`}
                  className="bg-[#0A1628] text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-[#162238] transition-colors"
                >
                  Voir les candidats
                </Link>
                <Link
                  href={`/dashboard/upload?job_id=${job.id}`}
                  className="bg-gray-100 text-[#0A1628] px-4 py-2 rounded-lg text-sm font-semibold hover:bg-gray-200 transition-colors"
                >
                  Déposer des CVs
                </Link>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-16 text-center">
          <div className="text-5xl mb-4">📋</div>
          <h2 className="font-semibold text-[#0A1628] text-xl mb-2">
            Aucune offre d'emploi pour le moment
          </h2>
          <p className="text-gray-500 mb-6">
            Créez votre première offre pour commencer à analyser des CVs.
          </p>
          <Link
            href="/dashboard/jobs/new"
            className="inline-block bg-[#00C2A8] text-white px-6 py-3 rounded-xl font-semibold hover:bg-[#00a893] transition-colors"
          >
            Créer une offre
          </Link>
        </div>
      )}
    </div>
  )
}
