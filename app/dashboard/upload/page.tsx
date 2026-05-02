'use client'

import { useState, useEffect, useCallback } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { useDropzone } from 'react-dropzone'
import { Suspense } from 'react'

interface Job {
  id: string
  title: string
}

function UploadContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [jobs, setJobs] = useState<Job[]>([])
  const [selectedJobId, setSelectedJobId] = useState(searchParams.get('job_id') ?? '')
  const [files, setFiles] = useState<File[]>([])
  const [processing, setProcessing] = useState(false)
  const [progress, setProgress] = useState({ current: 0, total: 0 })
  const [error, setError] = useState('')

  useEffect(() => {
    const load = async () => {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return

      const { data: profile } = await supabase
        .from('profiles')
        .select('company_id')
        .eq('id', user.id)
        .single()

      const { data } = await supabase
        .from('job_postings')
        .select('id, title')
        .eq('company_id', profile?.company_id)
        .eq('status', 'active')
        .order('created_at', { ascending: false })

      setJobs(data ?? [])
    }
    load()
  }, [])

  const onDrop = useCallback((accepted: File[]) => {
    const pdfs = accepted.filter((f) => f.type === 'application/pdf')
    setFiles((prev) => {
      const combined = [...prev, ...pdfs]
      return combined.slice(0, 30)
    })
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'application/pdf': ['.pdf'] },
    maxFiles: 30,
  })

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index))
  }

  const handleProcess = async () => {
    if (!selectedJobId) { setError('Veuillez sélectionner une offre d\'emploi.'); return }
    if (files.length === 0) { setError('Veuillez ajouter au moins un CV.'); return }

    setError('')
    setProcessing(true)
    setProgress({ current: 0, total: files.length })

    try {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) throw new Error('Non connecté')

      const { data: profile } = await supabase
        .from('profiles')
        .select('company_id')
        .eq('id', user.id)
        .single()

      const companyId = profile?.company_id

      for (let i = 0; i < files.length; i++) {
        const file = files[i]
        setProgress({ current: i + 1, total: files.length })

        // Upload to Supabase Storage
        const path = `${companyId}/${selectedJobId}/${Date.now()}_${file.name}`
        const { error: uploadError } = await supabase.storage
          .from('cvs')
          .upload(path, file)

        if (uploadError) continue

        // Send to API for AI processing
        const formData = new FormData()
        formData.append('file', file)
        formData.append('job_id', selectedJobId)
        formData.append('company_id', companyId)
        formData.append('storage_path', path)

        await fetch('/api/process-cvs', {
          method: 'POST',
          body: formData,
        })
      }

      router.push(`/dashboard/jobs/${selectedJobId}/candidates`)
    } catch (err) {
      setError('Une erreur est survenue. Veuillez réessayer.')
      setProcessing(false)
    }
  }

  if (processing) {
    const pct = Math.round((progress.current / progress.total) * 100)
    return (
      <div className="max-w-lg mx-auto text-center py-20">
        <div className="text-5xl mb-6">🤖</div>
        <h2 className="font-clash text-2xl font-extrabold text-[#0A1628] mb-2">
          Analyse en cours…
        </h2>
        <p className="text-gray-500 mb-6">
          {progress.current} / {progress.total} CVs traités
        </p>
        <div className="w-full bg-gray-200 rounded-full h-3 mb-2">
          <div
            className="bg-[#00C2A8] h-3 rounded-full transition-all duration-500"
            style={{ width: `${pct}%` }}
          />
        </div>
        <p className="text-sm text-gray-400">{pct}%</p>
      </div>
    )
  }

  return (
    <div className="max-w-2xl">
      <div className="mb-8">
        <h1 className="font-clash text-2xl md:text-3xl font-extrabold text-[#0A1628]">
          Déposer des CVs
        </h1>
        <p className="text-gray-500 mt-1">Maximum 30 CVs au format PDF par analyse.</p>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-6">
        {/* Job selector */}
        <div>
          <label className="block text-sm font-semibold text-[#0A1628] mb-2">
            Sélectionner l'offre d'emploi *
          </label>
          <select
            value={selectedJobId}
            onChange={(e) => setSelectedJobId(e.target.value)}
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-[#0A1628] focus:outline-none focus:ring-2 focus:ring-[#00C2A8] bg-white"
          >
            <option value="">-- Choisir une offre --</option>
            {jobs.map((job) => (
              <option key={job.id} value={job.id}>{job.title}</option>
            ))}
          </select>
        </div>

        {/* Dropzone */}
        <div>
          <label className="block text-sm font-semibold text-[#0A1628] mb-2">
            CVs (PDF uniquement, max 30)
          </label>
          <div
            {...getRootProps()}
            className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors ${
              isDragActive
                ? 'border-[#00C2A8] bg-[#00C2A8]/5'
                : 'border-gray-200 hover:border-[#00C2A8] hover:bg-gray-50'
            }`}
          >
            <input {...getInputProps()} />
            <div className="text-4xl mb-3">📎</div>
            <p className="font-semibold text-[#0A1628]">
              {isDragActive ? 'Relâchez ici' : 'Glissez vos CVs ici ou cliquez pour sélectionner'}
            </p>
            <p className="text-sm text-gray-400 mt-1">Format PDF uniquement</p>
          </div>
        </div>

        {/* File list */}
        {files.length > 0 && (
          <div className="space-y-2">
            <p className="text-sm font-semibold text-[#0A1628]">
              {files.length} fichier{files.length > 1 ? 's' : ''} sélectionné{files.length > 1 ? 's' : ''}
            </p>
            <div className="max-h-48 overflow-y-auto space-y-1.5">
              {files.map((file, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between bg-gray-50 rounded-lg px-3 py-2"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="text-sm">📄</span>
                    <span className="text-sm text-[#0A1628] truncate">{file.name}</span>
                    <span className="text-xs text-gray-400 flex-shrink-0">
                      {(file.size / 1024).toFixed(0)} Ko
                    </span>
                  </div>
                  <button
                    onClick={() => removeFile(i)}
                    className="text-gray-400 hover:text-red-500 ml-2 flex-shrink-0 text-lg leading-none"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {error && (
          <p className="text-red-500 text-sm bg-red-50 rounded-lg px-4 py-3">{error}</p>
        )}

        <button
          onClick={handleProcess}
          disabled={files.length === 0 || !selectedJobId}
          className="w-full bg-[#00C2A8] text-white py-4 rounded-xl font-bold text-lg hover:bg-[#00a893] transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Lancer l'analyse IA ({files.length} CV{files.length > 1 ? 's' : ''})
        </button>
      </div>
    </div>
  )
}

export default function UploadPage() {
  return (
    <Suspense fallback={<div className="py-20 text-center text-gray-400">Chargement...</div>}>
      <UploadContent />
    </Suspense>
  )
}
