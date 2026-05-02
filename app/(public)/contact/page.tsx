'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'

export default function ContactPage() {
  const [form, setForm] = useState({
    full_name: '',
    company_name: '',
    email: '',
    whatsapp: '',
  })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    const supabase = createClient()
    const { error: dbError } = await supabase.from('demo_requests').insert({
      full_name: form.full_name,
      company_name: form.company_name,
      email: form.email,
      whatsapp: form.whatsapp,
    })

    if (dbError) {
      setError('Une erreur est survenue. Veuillez réessayer.')
      setLoading(false)
      return
    }

    setSuccess(true)
    setLoading(false)
  }

  return (
    <div className="bg-white min-h-screen">
      <section className="bg-[#0A1628] text-white py-16 px-4">
        <div className="max-w-xl mx-auto text-center">
          <h1 className="font-clash text-4xl md:text-5xl font-extrabold mb-4">Demander une démo</h1>
          <p className="text-gray-300 text-lg">
            Remplissez ce formulaire et nous vous contacterons dans les 24 heures.
          </p>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-lg mx-auto">
          {success ? (
            <div className="bg-[#00C2A8]/10 border border-[#00C2A8] rounded-2xl p-8 text-center">
              <div className="text-5xl mb-4">✅</div>
              <h2 className="font-clash text-2xl font-extrabold text-[#0A1628] mb-2">
                Merci !
              </h2>
              <p className="text-gray-600">Nous vous contacterons très bientôt.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-[#0A1628] mb-2">
                  Nom complet *
                </label>
                <input
                  type="text"
                  required
                  value={form.full_name}
                  onChange={(e) => setForm({ ...form, full_name: e.target.value })}
                  placeholder="Votre nom et prénom"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-[#0A1628] focus:outline-none focus:ring-2 focus:ring-[#00C2A8] focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#0A1628] mb-2">
                  Nom du cabinet *
                </label>
                <input
                  type="text"
                  required
                  value={form.company_name}
                  onChange={(e) => setForm({ ...form, company_name: e.target.value })}
                  placeholder="Nom de votre cabinet de recrutement"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-[#0A1628] focus:outline-none focus:ring-2 focus:ring-[#00C2A8] focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#0A1628] mb-2">
                  Adresse email *
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="vous@cabinet.com"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-[#0A1628] focus:outline-none focus:ring-2 focus:ring-[#00C2A8] focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#0A1628] mb-2">
                  Numéro WhatsApp *
                </label>
                <input
                  type="tel"
                  required
                  value={form.whatsapp}
                  onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
                  placeholder="+221 77 000 00 00"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-[#0A1628] focus:outline-none focus:ring-2 focus:ring-[#00C2A8] focus:border-transparent"
                />
              </div>

              {error && (
                <p className="text-red-500 text-sm bg-red-50 rounded-lg px-4 py-3">{error}</p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#00C2A8] text-white py-4 rounded-xl font-bold text-lg hover:bg-[#00a893] transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? 'Envoi en cours...' : 'Envoyer ma demande'}
              </button>

              <p className="text-center text-gray-400 text-sm">
                Nous vous répondrons dans les 24 heures.
              </p>
            </form>
          )}
        </div>
      </section>
    </div>
  )
}
