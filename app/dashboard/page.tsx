import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data: profile } = await supabase
    .from('profiles')
    .select('company_id, role')
    .eq('id', user.id)
    .single()

  if (profile?.role === 'admin') redirect('/admin')

  const companyId = profile?.company_id

  // Fetch stats
  const now = new Date()
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1).toISOString()

  const [
    { count: cvsThisMonth },
    { count: activeJobs },
    { count: shortlisted },
    { count: interviews },
  ] = await Promise.all([
    supabase
      .from('candidates')
      .select('*', { count: 'exact', head: true })
      .eq('company_id', companyId)
      .gte('created_at', startOfMonth),
    supabase
      .from('job_postings')
      .select('*', { count: 'exact', head: true })
      .eq('company_id', companyId)
      .eq('status', 'active'),
    supabase
      .from('candidates')
      .select('*', { count: 'exact', head: true })
      .eq('company_id', companyId)
      .eq('stage', 'shortlisted'),
    supabase
      .from('candidates')
      .select('*', { count: 'exact', head: true })
      .eq('company_id', companyId)
      .eq('stage', 'interview_scheduled'),
  ])

  // Recent activity
  const { data: recentJobs } = await supabase
    .from('job_postings')
    .select(`
      id, title, created_at, status,
      candidates(count)
    `)
    .eq('company_id', companyId)
    .order('created_at', { ascending: false })
    .limit(5)

  const stats = [
    { label: 'CVs traités ce mois', value: cvsThisMonth ?? 0, icon: '📄' },
    { label: 'Offres actives', value: activeJobs ?? 0, icon: '📋' },
    { label: 'En shortlist', value: shortlisted ?? 0, icon: '⭐' },
    { label: 'Entretiens planifiés', value: interviews ?? 0, icon: '📅' },
  ]

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <h1 className="font-clash text-2xl md:text-3xl font-extrabold text-[#0A1628]">
          Tableau de bord
        </h1>
        <div className="flex gap-3">
          <Link
            href="/dashboard/jobs/new"
            className="bg-[#0A1628] text-white px-4 py-2.5 rounded-xl font-semibold text-sm hover:bg-[#162238] transition-colors"
          >
            + Nouvelle offre
          </Link>
          <Link
            href="/dashboard/upload"
            className="bg-[#00C2A8] text-white px-4 py-2.5 rounded-xl font-semibold text-sm hover:bg-[#00a893] transition-colors"
          >
            Déposer des CVs
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
            <div className="text-2xl mb-2">{stat.icon}</div>
            <div className="font-clash text-3xl font-extrabold text-[#0A1628]">{stat.value}</div>
            <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Recent activity */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm">
        <div className="px-6 py-4 border-b border-gray-100">
          <h2 className="font-semibold text-[#0A1628]">Activité récente</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-50">
                <th className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wider px-6 py-3">
                  Poste
                </th>
                <th className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wider px-6 py-3 hidden sm:table-cell">
                  Date
                </th>
                <th className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wider px-6 py-3">
                  Statut
                </th>
                <th className="px-6 py-3" />
              </tr>
            </thead>
            <tbody>
              {recentJobs && recentJobs.length > 0 ? (
                recentJobs.map((job) => (
                  <tr key={job.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 font-medium text-[#0A1628]">{job.title}</td>
                    <td className="px-6 py-4 text-sm text-gray-500 hidden sm:table-cell">
                      {new Date(job.created_at).toLocaleDateString('fr-FR')}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-block px-2.5 py-1 rounded-full text-xs font-semibold ${
                          job.status === 'active'
                            ? 'bg-green-100 text-green-700'
                            : 'bg-gray-100 text-gray-600'
                        }`}
                      >
                        {job.status === 'active' ? 'Actif' : 'Fermé'}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <Link
                        href={`/dashboard/jobs/${job.id}/candidates`}
                        className="text-sm text-[#00C2A8] font-semibold hover:underline"
                      >
                        Voir →
                      </Link>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} className="px-6 py-12 text-center text-gray-400">
                    Aucune offre pour le moment.{' '}
                    <Link href="/dashboard/jobs/new" className="text-[#00C2A8] font-semibold hover:underline">
                      Créer une offre
                    </Link>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
