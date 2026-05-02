'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import Link from 'next/link'

type Stage = 'shortlisted' | 'interview_scheduled' | 'rejected' | 'hired'

interface Candidate {
  id: string
  candidate_name: string
  cv_filename: string
  cv_storage_path: string
  relevant: boolean
  match_score: number
  key_matching_skills: string[]
  missing_skills: string[]
  experience_summary: string
  recommendation: string
  stage: Stage
}

interface Job {
  id: string
  title: string
}

const stageLabels: Record<Stage, string> = {
  shortlisted: 'En shortlist',
  interview_scheduled: 'Entretien planifié',
  rejected: 'Rejeté',
  hired: 'Embauché',
}

function ScoreBar({ score }: { score: number }) {
  const color = score >= 80 ? '#4ade80' : score >= 60 ? '#facc15' : '#f87171'
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 bg-gray-100 rounded-full h-2">
        <div
          className="h-2 rounded-full transition-all"
          style={{ width: `${score}%`, backgroundColor: color }}
        />
      </div>
      <span className="text-sm font-bold" style={{ color }}>
        {score}%
      </span>
    </div>
  )
}

function StageDropdown({ candidate, onUpdate }: { candidate: Candidate; onUpdate: (id: string, stage: Stage) => void }) {
  const [loading, setLoading] = useState(false)

  const handleChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newStage = e.target.value as Stage
    setLoading(true)
    const supabase = createClient()
    await supabase.from('candidates').update({ stage: newStage }).eq('id', candidate.id)
    onUpdate(candidate.id, newStage)
    setLoading(false)
  }

  return (
    <select
      value={candidate.stage}
      onChange={handleChange}
      disabled={loading}
      className="text-xs border border-gray-200 rounded-lg px-2 py-1.5 bg-white text-[#0A1628] focus:outline-none focus:ring-1 focus:ring-[#2563EB] disabled:opacity-50"
    >
      {Object.entries(stageLabels).map(([value, label]) => (
        <option key={value} value={value}>{label}</option>
      ))}
    </select>
  )
}

export default function CandidatesClient({ job, candidates: initial }: { job: Job; candidates: Candidate[] }) {
  const [candidates, setCandidates] = useState(initial)
  const [tab, setTab] = useState<'shortlist' | 'irrelevant' | 'all'>('shortlist')
  const [cvLoading, setCvLoading] = useState<string | null>(null)

  const relevant = candidates.filter((c) => c.relevant).sort((a, b) => b.match_score - a.match_score)
  const irrelevant = candidates.filter((c) => !c.relevant)
  const displayed = tab === 'shortlist' ? relevant : tab === 'irrelevant' ? irrelevant : candidates

  const handleStageUpdate = (id: string, stage: Stage) => {
    setCandidates((prev) => prev.map((c) => (c.id === id ? { ...c, stage } : c)))
  }

  const openCV = async (candidate: Candidate) => {
    setCvLoading(candidate.id)
    const supabase = createClient()
    const { data } = await supabase.storage.from('cvs').createSignedUrl(candidate.cv_storage_path, 60)
    if (data?.signedUrl) window.open(data.signedUrl, '_blank')
    setCvLoading(null)
  }

  const tabs = [
    { key: 'shortlist', label: `Shortlist (${relevant.length})` },
    { key: 'irrelevant', label: `Non pertinents (${irrelevant.length})` },
    { key: 'all', label: `Tous (${candidates.length})` },
  ]

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
        <div>
          <Link href="/dashboard/jobs" className="text-sm text-[#2563EB] hover:underline">
            ← Offres d'emploi
          </Link>
          <h1 className="font-clash text-2xl md:text-3xl font-extrabold text-[#0A1628] mt-1">
            {job.title}
          </h1>
          <div className="flex flex-wrap gap-4 mt-2 text-sm text-gray-500">
            <span>📄 {candidates.length} CVs analysés</span>
            <span className="text-green-600 font-medium">✅ {relevant.length} pertinents</span>
            <span className="text-red-500">❌ {irrelevant.length} non pertinents</span>
          </div>
        </div>
        <Link
          href={`/dashboard/upload?job_id=${job.id}`}
          className="bg-[#2563EB] text-white px-4 py-2.5 rounded-xl font-semibold text-sm hover:bg-[#1D4ED8] transition-colors flex-shrink-0"
        >
          + Ajouter des CVs
        </Link>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 border-b border-gray-200 mb-6">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key as typeof tab)}
            className={`px-4 py-2.5 text-sm font-semibold transition-colors border-b-2 -mb-px ${
              tab === t.key
                ? 'border-[#2563EB] text-[#2563EB]'
                : 'border-transparent text-gray-500 hover:text-[#0A1628]'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Candidates */}
      {displayed.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <div className="text-4xl mb-3">📭</div>
          <p>Aucun candidat dans cette catégorie.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {displayed.map((candidate, index) => (
            <div
              key={candidate.id}
              className={`bg-white rounded-2xl border shadow-sm p-5 ${
                tab === 'shortlist' ? 'border-gray-100' : 'border-gray-100'
              }`}
            >
              {tab === 'shortlist' && (
                <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                  {/* Rank */}
                  <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-[#0A1628] text-white flex items-center justify-center font-extrabold text-sm">
                    #{index + 1}
                  </div>

                  {/* Main content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
                      <h3 className="font-semibold text-[#0A1628] text-lg">
                        {candidate.candidate_name}
                      </h3>
                      <StageDropdown candidate={candidate} onUpdate={handleStageUpdate} />
                    </div>

                    <ScoreBar score={candidate.match_score} />

                    <p className="text-sm text-gray-600 mt-3 mb-3">{candidate.experience_summary}</p>

                    {candidate.key_matching_skills?.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mb-2">
                        {candidate.key_matching_skills.map((skill, i) => (
                          <span key={i} className="bg-[#2563EB]/10 text-[#1D4ED8] text-xs px-2.5 py-1 rounded-full font-medium">
                            {skill}
                          </span>
                        ))}
                      </div>
                    )}

                    {candidate.missing_skills?.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mb-3">
                        {candidate.missing_skills.map((skill, i) => (
                          <span key={i} className="bg-gray-100 text-gray-500 text-xs px-2.5 py-1 rounded-full">
                            {skill}
                          </span>
                        ))}
                      </div>
                    )}

                    <p className="text-sm text-gray-500 italic">"{candidate.recommendation}"</p>

                    <button
                      onClick={() => openCV(candidate)}
                      disabled={cvLoading === candidate.id}
                      className="mt-3 text-sm text-[#2563EB] font-semibold hover:underline disabled:opacity-50"
                    >
                      {cvLoading === candidate.id ? 'Ouverture...' : '📄 Voir le CV'}
                    </button>
                  </div>
                </div>
              )}

              {tab !== 'shortlist' && (
                <div>
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
                    <div>
                      <h3 className="font-semibold text-[#0A1628]">{candidate.candidate_name}</h3>
                      <p className="text-xs text-gray-400">{candidate.cv_filename}</p>
                    </div>
                    {tab === 'all' && <ScoreBar score={candidate.match_score} />}
                  </div>
                  <p className="text-sm text-gray-500 italic">"{candidate.recommendation}"</p>
                  <button
                    onClick={() => openCV(candidate)}
                    disabled={cvLoading === candidate.id}
                    className="mt-2 text-sm text-[#2563EB] font-semibold hover:underline disabled:opacity-50"
                  >
                    {cvLoading === candidate.id ? 'Ouverture...' : '📄 Voir le CV'}
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
