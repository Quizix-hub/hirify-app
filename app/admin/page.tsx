import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'

export default async function AdminPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .single()

  if (profile?.role !== 'admin') redirect('/dashboard')

  const now = new Date()
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1).toISOString()

  const [
    { count: totalClients },
    { count: cvsThisMonth },
    { count: pendingRequests },
  ] = await Promise.all([
    supabase.from('companies').select('*', { count: 'exact', head: true }).eq('status', 'active'),
    supabase.from('candidates').select('*', { count: 'exact', head: true }).gte('created_at', startOfMonth),
    supabase.from('demo_requests').select('*', { count: 'exact', head: true }).eq('handled', false),
  ])

  const { data: companies } = await supabase
    .from('companies')
    .select('*')
    .order('created_at', { ascending: false })

  const stats = [
    { label: 'Clients actifs', value: totalClients ?? 0, icon: '🏢' },
    { label: 'CVs traités ce mois', value: cvsThisMonth ?? 0, icon: '📄' },
    { label: 'Demandes en attente', value: pendingRequests ?? 0, icon: '📬' },
  ]

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-clash text-2xl md:text-3xl font-extrabold text-[#0A1628]">
          Administration
        </h1>
        <Link
          href="/admin/clients/new"
          className="bg-[#2563EB] text-white px-5 py-2.5 rounded-xl font-semibold text-sm hover:bg-[#1D4ED8] transition-colors"
        >
          + Nouveau client
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <div className="text-2xl mb-2">{stat.icon}</div>
            <div className="font-clash text-3xl font-extrabold text-[#0A1628]">{stat.value}</div>
            <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Clients table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm">
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <h2 className="font-semibold text-[#0A1628]">Clients</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-50">
                {['Cabinet', 'Email', 'Date de création', 'Statut', 'Actions'].map((h) => (
                  <th key={h} className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wider px-6 py-3">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {companies?.map((company) => (
                <CompanyRow key={company.id} company={company} />
              ))}
              {(!companies || companies.length === 0) && (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-gray-400">
                    Aucun client. <Link href="/admin/clients/new" className="text-[#2563EB] font-semibold">Créer un client</Link>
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

function CompanyRow({ company }: { company: Record<string, string> }) {
  return (
    <tr className="border-b border-gray-50">
      <td className="px-6 py-4 font-medium text-[#0A1628]">{company.name}</td>
      <td className="px-6 py-4 text-sm text-gray-500">{company.email}</td>
      <td className="px-6 py-4 text-sm text-gray-500">
        {new Date(company.created_at).toLocaleDateString('fr-FR')}
      </td>
      <td className="px-6 py-4">
        <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-semibold ${
          company.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-600'
        }`}>
          {company.status === 'active' ? 'Actif' : 'Suspendu'}
        </span>
      </td>
      <td className="px-6 py-4">
        <ToggleClientButton companyId={company.id} status={company.status} />
      </td>
    </tr>
  )
}

function ToggleClientButton({ companyId, status }: { companyId: string; status: string }) {
  return (
    <form action={`/api/admin/toggle-client`} method="POST">
      <input type="hidden" name="company_id" value={companyId} />
      <input type="hidden" name="status" value={status} />
      <button
        type="submit"
        className={`text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors ${
          status === 'active'
            ? 'bg-red-100 text-red-600 hover:bg-red-200'
            : 'bg-green-100 text-green-700 hover:bg-green-200'
        }`}
      >
        {status === 'active' ? 'Suspendre' : 'Réactiver'}
      </button>
    </form>
  )
}
