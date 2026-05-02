'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function NewClientPage() {
  const router = useRouter()
  const [form, setForm] = useState({
    company_name: '',
    email: '',
    password: '',
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setSuccess('')

    const res = await fetch('/api/admin/create-client', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    })

    const data = await res.json()

    if (!res.ok) {
      setError(data.error || 'Erreur lors de la création du client.')
      setLoading(false)
      return
    }

    setSuccess(`Client "${form.company_name}" créé avec succès.`)
    setForm({ company_name: '', email: '', password: '' })
    setLoading(false)
  }

  return (
    <div className="max-w-lg">
      <div className="mb-8">
        <h1 className="font-clash text-2xl md:text-3xl font-extrabold text-[#0A1628]">
          Créer un nouveau client
        </h1>
        <p className="text-gray-500 mt-1">
          Crée un compte utilisateur et un espace cabinet pour ce client.
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-semibold text-[#0A1628] mb-2">
              Nom du cabinet *
            </label>
            <input
              type="text"
              required
              value={form.company_name}
              onChange={(e) => setForm({ ...form, company_name: e.target.value })}
              placeholder="Cabinet Diallo RH"
              className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#00C2A8] focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#0A1628] mb-2">
              Email de connexion *
            </label>
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="contact@cabinet.com"
              className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#00C2A8] focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#0A1628] mb-2">
              Mot de passe temporaire *
            </label>
            <input
              type="text"
              required
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              placeholder="Minimum 8 caractères"
              className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#00C2A8] focus:border-transparent"
            />
            <p className="text-xs text-gray-400 mt-1">Transmettez ce mot de passe au client par WhatsApp ou email.</p>
          </div>

          {error && <p className="text-red-500 text-sm bg-red-50 rounded-lg px-4 py-3">{error}</p>}
          {success && <p className="text-green-600 text-sm bg-green-50 rounded-lg px-4 py-3">{success}</p>}

          <div className="flex gap-3">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-[#00C2A8] text-white py-3 rounded-xl font-bold hover:bg-[#00a893] transition-colors disabled:opacity-60"
            >
              {loading ? 'Création...' : 'Créer le client'}
            </button>
            <button
              type="button"
              onClick={() => router.back()}
              className="px-6 py-3 rounded-xl font-semibold text-gray-600 bg-gray-100 hover:bg-gray-200 transition-colors"
            >
              Annuler
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
