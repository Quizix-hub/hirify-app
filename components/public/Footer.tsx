import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-[#0A1628] text-white py-10 px-4">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <p className="font-clash text-2xl font-extrabold mb-1">Hirify</p>
          <p className="text-gray-400 text-sm">Recrutement intelligent pour l'Afrique</p>
        </div>

        <div className="flex flex-col items-center md:items-end gap-2 text-sm text-gray-400">
          <a href="mailto:contact@hirify.com" className="hover:text-[#00C2A8] transition-colors">
            contact@hirify.com
          </a>
          <a href="https://wa.me/221000000000" target="_blank" rel="noopener noreferrer" className="hover:text-[#00C2A8] transition-colors">
            WhatsApp
          </a>
          <Link href="/politique-de-confidentialite" className="hover:text-[#00C2A8] transition-colors">
            Politique de confidentialité
          </Link>
          <p>© 2025 Hirify. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  )
}
