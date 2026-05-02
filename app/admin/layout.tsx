import Link from 'next/link'

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-[#0A1628] text-white py-3 px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-6">
            <span className="font-clash text-xl font-extrabold">Hirify Admin</span>
            <Link href="/admin" className="text-sm text-gray-400 hover:text-white transition-colors">
              Vue d'ensemble
            </Link>
            <Link href="/admin/clients/new" className="text-sm text-gray-400 hover:text-white transition-colors">
              Nouveau client
            </Link>
            <Link href="/admin/demo-requests" className="text-sm text-gray-400 hover:text-white transition-colors">
              Demandes de démo
            </Link>
          </div>
          <span className="text-xs text-[#2563EB] font-semibold uppercase tracking-wider">Admin</span>
        </div>
      </nav>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">{children}</main>
    </div>
  )
}
