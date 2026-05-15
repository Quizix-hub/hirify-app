'use client'

import { useState } from 'react'
import Link from 'next/link'
import LanguageSwitcher from './LanguageSwitcher'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="w-full bg-white border-b border-slate-100 sticky top-0 z-50 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
        <Link href="/" className="font-clash text-2xl font-extrabold text-[#0A1628] tracking-tight">
          Hirify
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-7">
          <Link href="/" className="text-slate-500 font-medium hover:text-[#0A1628] transition-colors text-sm">
            Accueil
          </Link>
          <Link href="/comment-ca-marche" className="text-slate-500 font-medium hover:text-[#0A1628] transition-colors text-sm">
            Comment ça marche
          </Link>
          <Link href="/a-propos" className="text-slate-500 font-medium hover:text-[#0A1628] transition-colors text-sm">
            À propos
          </Link>
          <LanguageSwitcher />
          <Link href="/login" className="text-slate-700 font-semibold text-sm hover:text-[#0A1628] transition-colors">
            Connexion
          </Link>
          <Link
            href="/contact"
            className="text-white px-5 py-2.5 rounded-xl font-semibold text-sm transition-all duration-200 hover:opacity-90"
            style={{ background: 'linear-gradient(135deg, #2563EB, #3B82F6)', boxShadow: '0 2px 12px rgba(37,99,235,0.3)' }}
          >
            Demander une démo
          </Link>
        </div>

        {/* Mobile button */}
        <div className="md:hidden flex items-center gap-2">
          <LanguageSwitcher />
          <button className="p-2" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
            <div className="space-y-1.5">
              <span className={`block w-5 h-0.5 bg-[#0A1628] transition-all origin-center ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`block w-5 h-0.5 bg-[#0A1628] transition-all ${menuOpen ? 'opacity-0' : ''}`} />
              <span className={`block w-5 h-0.5 bg-[#0A1628] transition-all origin-center ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 px-4 py-4 space-y-3">
          {['/', '/comment-ca-marche', '/a-propos', '/login'].map((href, i) => (
            <Link key={href} href={href} className="block text-slate-600 font-medium py-2 text-sm" onClick={() => setMenuOpen(false)}>
              {['Accueil', 'Comment ça marche', 'À propos', 'Connexion'][i]}
            </Link>
          ))}
          <Link
            href="/contact"
            className="block text-white px-5 py-3 rounded-xl font-semibold text-center text-sm"
            style={{ background: 'linear-gradient(135deg, #2563EB, #3B82F6)' }}
            onClick={() => setMenuOpen(false)}
          >
            Demander une démo
          </Link>
        </div>
      )}
    </nav>
  )
}
