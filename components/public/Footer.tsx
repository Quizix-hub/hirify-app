import Link from 'next/link'

export default function Footer() {
  return (
    <footer
      className="text-white py-12 px-4 border-t border-white/5"
      style={{ background: 'linear-gradient(135deg, #050e1f 0%, #0a1628 100%)' }}
    >
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start justify-between gap-8">
        <div>
          <p className="font-clash text-2xl font-extrabold mb-1 tracking-tight">Hirify</p>
          <p className="text-slate-400 text-sm">Recrutement intelligent pour l'Afrique</p>
        </div>

        <div className="flex flex-col gap-2 text-sm text-slate-400">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-1">Contact</p>
          <a href="mailto:contact@hirify.com" className="hover:text-white transition-colors">
            contact@hirify.com
          </a>
          <a href="https://wa.me/221000000000" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
            WhatsApp
          </a>
        </div>

        <div className="flex flex-col gap-2 text-sm text-slate-400">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-1">Liens</p>
          <Link href="/comment-ca-marche" className="hover:text-white transition-colors">Comment ça marche</Link>
          <Link href="/a-propos" className="hover:text-white transition-colors">À propos</Link>
          <Link href="/politique-de-confidentialite" className="hover:text-white transition-colors">Politique de confidentialité</Link>
        </div>
      </div>

      <div className="max-w-6xl mx-auto mt-10 pt-6 border-t border-white/5 text-xs text-slate-500">
        © 2025 Hirify. Tous droits réservés.
      </div>
    </footer>
  )
}
