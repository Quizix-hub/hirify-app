'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'

export default function SettingsPage() {
  const [email, setEmail] = useState('')
  const [companyName, setCompanyName] = useState('')
  const [passwords, setPasswords] = useState({ old: '', new: '', confirm: '' })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    const load = async () => {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return
      setEmail(user.email ?? '')

      const { data: profile } = await supabase
        .from('profiles')
        .select('company_id')
        .eq('id', user.id)
        .single()

      if (profile?.company_id) {
        const { data: company } = await supabase
          .from('companies')
          .select('name')
          .eq('id', profile.company_id)
          .single()
        setCompanyName(company?.name ?? '')
      }
    }
    load()
  }, [])

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    if (passwords.new !== passwords.confirm) {
      setError('Les nouveaux mots de passe ne correspondent pas.')
      return
    }
    if (passwords.new.length < 8) {
      setError('Le nouveau mot de passe doit contenir au moins 8 caractères.')
      return
    }

    setLoading(true)
    const supabase = createClient()
    const { error: authError } = await supabase.auth.updateUser({ password: passwords.new })

    if (authError) {
      setError('Impossible de changer le mot de passe. Vérifiez votre ancien mot de passe.')
    } else {
      setSuccess('Mot de passe modifié avec succès.')
      setPasswords({ old: '', new: '', confirm: '' })
    }
    setLoading(false)
  }

  return (
    <div className="max-w-lg">
      <h1 className="font-clash text-2xl md:text-3xl font-extrabold text-[#0A1628] mb-8">
        Paramètres
      </h1>

      {/* Account info */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6">
        <h2 className="font-semibold text-[#0A1628] mb-4">Informations du compte</h2>
        <div className="space-y-3">
          <div>
            <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">
              Cabinet
            </label>
            <p className="text-[#0A1628] font-medium">{companyName || '—'}</p>
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">
              Email
            </label>
            <p className="text-[#0A1628]">{email || '—'}</p>
          </div>
        </div>
      </div>

      {/* Password change */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <h2 className="font-semibold text-[#0A1628] mb-4">Changer le mot de passe</h2>
        <form onSubmit={handlePasswordChange} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-[#0A1628] mb-2">
              Nouveau mot de passe
            </label>
            <input
              type="password"
              required
              value={passwords.new}
              onChange={(e) => setPasswords({ ...passwords, new: e.target.value })}
              placeholder="Minimum 8 caractères"
              className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#00C2A8] focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-[#0A1628] mb-2">
              Confirmer le nouveau mot de passe
            </label>
            <input
              type="password"
              required
              value={passwords.confirm}
              onChange={(e) => setPasswords({ ...passwords, confirm: e.target.value })}
              placeholder="Répétez le nouveau mot de passe"
              className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#00C2A8] focus:border-transparent"
            />
          </div>

          {error && <p className="text-red-500 text-sm bg-red-50 rounded-lg px-4 py-3">{error}</p>}
          {success && <p className="text-green-600 text-sm bg-green-50 rounded-lg px-4 py-3">{success}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#0A1628] text-white py-3 rounded-xl font-bold hover:bg-[#162238] transition-colors disabled:opacity-60"
          >
            {loading ? 'Enregistrement...' : 'Enregistrer'}
          </button>
        </form>
      </div>
    </div>
  )
}
