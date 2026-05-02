'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="w-full bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
        <Link href="/" className="font-clash text-2xl font-extrabold text-[#0A1628]">
          Hirify
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-[#0A1628] font-medium hover:text-[#2563EB] transition-colors">
            Accueil
          </Link>
          <Link href="/comment-ca-marche" className="text-[#0A1628] font-medium hover:text-[#2563EB] transition-colors">
            Comment ça marche
          </Link>
          <Link href="/a-propos" className="text-[#0A1628] font-medium hover:text-[#2563EB] transition-colors">
            À propos
          </Link>
          <Link
            href="/contact"
            className="bg-[#2563EB] text-white px-5 py-2.5 rounded-lg font-semibold hover:bg-[#1D4ED8] transition-colors"
          >
            Demander une démo
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden text-[#0A1628] p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          <div className="space-y-1.5">
            <span className={`block w-6 h-0.5 bg-[#0A1628] transition-all ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block w-6 h-0.5 bg-[#0A1628] transition-all ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-6 h-0.5 bg-[#0A1628] transition-all ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </div>
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 py-4 space-y-4">
          <Link href="/" className="block text-[#0A1628] font-medium py-2" onClick={() => setMenuOpen(false)}>
            Accueil
          </Link>
          <Link href="/comment-ca-marche" className="block text-[#0A1628] font-medium py-2" onClick={() => setMenuOpen(false)}>
            Comment ça marche
          </Link>
          <Link href="/a-propos" className="block text-[#0A1628] font-medium py-2" onClick={() => setMenuOpen(false)}>
            À propos
          </Link>
          <Link
            href="/contact"
            className="block bg-[#2563EB] text-white px-5 py-3 rounded-lg font-semibold text-center"
            onClick={() => setMenuOpen(false)}
          >
            Demander une démo
          </Link>
        </div>
      )}
    </nav>
  )
}
