'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

export default function NewJobPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [form, setForm] = useState({
    title: '',
    description: '',
    required_skills: '',
    experience_level: 'Intermédiaire',
    location: '',
    notes: '',
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) { router.push('/login'); return }

    const { data: profile } = await supabase
      .from('profiles')
      .select('company_id')
      .eq('id', user.id)
      .single()

    const { data: job, error: dbError } = await supabase
      .from('job_postings')
      .insert({
        company_id: profile?.company_id,
        title: form.title,
        description: form.description,
        required_skills: form.required_skills,
        experience_level: form.experience_level,
        location: form.location,
        notes: form.notes,
        status: 'active',
      })
      .select()
      .single()

    if (dbError) {
      setError('Erreur lors de la création. Veuillez réessayer.')
      setLoading(false)
      return
    }

    router.push('/dashboard/jobs')
  }

  return (
    <div className="max-w-2xl">
      <div className="mb-8">
        <h1 className="font-clash text-2xl md:text-3xl font-extrabold text-[#0A1628]">
          Nouvelle offre d'emploi
        </h1>
        <p className="text-gray-500 mt-1">
          Plus votre description est précise, plus l'IA sera efficace.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-5">
        <div>
          <label className="block text-sm font-semibold text-[#0A1628] mb-2">
            Titre du poste *
          </label>
          <input
            type="text"
            required
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder="Ex: Comptable Senior, Développeur Web, Chargé de Communication..."
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-[#0A1628] focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-[#0A1628] mb-2">
            Description du poste *
          </label>
          <textarea
            required
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            placeholder="Décrivez les missions, responsabilités et le contexte du poste..."
            rows={5}
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-[#0A1628] focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent resize-none"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-[#0A1628] mb-2">
            Compétences requises *
          </label>
          <input
            type="text"
            required
            value={form.required_skills}
            onChange={(e) => setForm({ ...form, required_skills: e.target.value })}
            placeholder="Ex: Excel, Comptabilité, Reporting financier, Anglais courant"
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-[#0A1628] focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent"
          />
          <p className="text-xs text-gray-400 mt-1">Séparez les compétences par des virgules</p>
        </div>

        <div>
          <label className="block text-sm font-semibold text-[#0A1628] mb-2">
            Niveau d'expérience *
          </label>
          <select
            value={form.experience_level}
            onChange={(e) => setForm({ ...form, experience_level: e.target.value })}
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-[#0A1628] focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent bg-white"
          >
            <option>Junior</option>
            <option>Intermédiaire</option>
            <option>Senior</option>
            <option>Direction</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold text-[#0A1628] mb-2">
            Lieu
          </label>
          <input
            type="text"
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
            placeholder="Ex: Lagos, Nairobi, Casablanca, Le Cap, Télétravail..."
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-[#0A1628] focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-[#0A1628] mb-2">
            Notes supplémentaires
          </label>
          <textarea
            value={form.notes}
            onChange={(e) => setForm({ ...form, notes: e.target.value })}
            placeholder="Informations complémentaires (salaire, avantages, critères spécifiques...)"
            rows={3}
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-[#0A1628] focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent resize-none"
          />
        </div>

        {error && (
          <p className="text-red-500 text-sm bg-red-50 rounded-lg px-4 py-3">{error}</p>
        )}

        <div className="flex gap-3 pt-2">
          <button
            type="submit"
            disabled={loading}
            className="flex-1 bg-[#2563EB] text-white py-3 rounded-xl font-bold hover:bg-[#1D4ED8] transition-colors disabled:opacity-60"
          >
            {loading ? 'Création...' : 'Créer l\'offre'}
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
  )
}
