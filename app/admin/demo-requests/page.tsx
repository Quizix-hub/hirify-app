import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import MarkHandledButton from './MarkHandledButton'

export default async function DemoRequestsPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data: profile } = await supabase.from('profiles').select('role').eq('id', user.id).single()
  if (profile?.role !== 'admin') redirect('/dashboard')

  const { data: requests } = await supabase
    .from('demo_requests')
    .select('*')
    .order('created_at', { ascending: false })

  const pending = requests?.filter((r) => !r.handled) ?? []
  const handled = requests?.filter((r) => r.handled) ?? []

  return (
    <div>
      <h1 className="font-clash text-2xl md:text-3xl font-extrabold text-[#0A1628] mb-8">
        Demandes de démo
      </h1>

      {/* Pending */}
      <div className="mb-8">
        <h2 className="font-semibold text-[#0A1628] mb-4">
          En attente
          <span className="ml-2 bg-[#00C2A8]/10 text-[#00a893] text-xs px-2 py-0.5 rounded-full font-medium">
            {pending.length}
          </span>
        </h2>
        {pending.length === 0 ? (
          <p className="text-gray-400 text-sm">Aucune demande en attente.</p>
        ) : (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-50">
                    {['Nom', 'Cabinet', 'Email', 'WhatsApp', 'Date', 'Action'].map((h) => (
                      <th key={h} className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wider px-5 py-3">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {pending.map((req) => (
                    <tr key={req.id} className="border-b border-gray-50 hover:bg-gray-50">
                      <td className="px-5 py-4 font-medium text-[#0A1628]">{req.full_name}</td>
                      <td className="px-5 py-4 text-sm text-gray-600">{req.company_name}</td>
                      <td className="px-5 py-4 text-sm text-gray-500">{req.email}</td>
                      <td className="px-5 py-4 text-sm text-gray-500">{req.whatsapp}</td>
                      <td className="px-5 py-4 text-sm text-gray-400">
                        {new Date(req.created_at).toLocaleDateString('fr-FR')}
                      </td>
                      <td className="px-5 py-4">
                        <MarkHandledButton requestId={req.id} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Handled */}
      {handled.length > 0 && (
        <div>
          <h2 className="font-semibold text-gray-400 mb-4">Traitées ({handled.length})</h2>
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden opacity-60">
            <div className="overflow-x-auto">
              <table className="w-full">
                <tbody>
                  {handled.map((req) => (
                    <tr key={req.id} className="border-b border-gray-50">
                      <td className="px-5 py-3 font-medium text-gray-500 text-sm">{req.full_name}</td>
                      <td className="px-5 py-3 text-sm text-gray-400">{req.company_name}</td>
                      <td className="px-5 py-3 text-sm text-gray-400">{req.email}</td>
                      <td className="px-5 py-3 text-sm text-gray-400">
                        {new Date(req.created_at).toLocaleDateString('fr-FR')}
                      </td>
                      <td className="px-5 py-3">
                        <span className="text-xs text-gray-400 font-medium">✓ Traité</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
