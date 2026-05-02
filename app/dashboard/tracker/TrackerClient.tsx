'use client'

import { useState } from 'react'
import { DragDropContext, Droppable, Draggable, DropResult } from '@hello-pangea/dnd'
import { createClient } from '@/lib/supabase/client'

type Stage = 'shortlisted' | 'interview_scheduled' | 'rejected' | 'hired'

interface Candidate {
  id: string
  candidate_name: string
  match_score: number
  stage: Stage
  job_id: string
  job_postings: { title: string } | null
}

interface Job {
  id: string
  title: string
}

const columns: { key: Stage; label: string; color: string; bg: string }[] = [
  { key: 'shortlisted', label: 'En shortlist', color: 'text-blue-600', bg: 'bg-blue-50' },
  { key: 'interview_scheduled', label: 'Entretien planifié', color: 'text-yellow-600', bg: 'bg-yellow-50' },
  { key: 'rejected', label: 'Rejeté', color: 'text-red-500', bg: 'bg-red-50' },
  { key: 'hired', label: 'Embauché', color: 'text-green-600', bg: 'bg-green-50' },
]

export default function TrackerClient({ jobs, candidates: initial }: { jobs: Job[]; candidates: Candidate[] }) {
  const [candidates, setCandidates] = useState(initial)
  const [filterJobId, setFilterJobId] = useState('')

  const filtered = filterJobId ? candidates.filter((c) => c.job_id === filterJobId) : candidates

  const getColumnCandidates = (stage: Stage) =>
    filtered.filter((c) => c.stage === stage)

  const onDragEnd = async (result: DropResult) => {
    if (!result.destination) return
    const { draggableId, destination } = result
    const newStage = destination.droppableId as Stage

    setCandidates((prev) =>
      prev.map((c) => (c.id === draggableId ? { ...c, stage: newStage } : c))
    )

    const supabase = createClient()
    await supabase.from('candidates').update({ stage: newStage }).eq('id', draggableId)
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <h1 className="font-clash text-2xl md:text-3xl font-extrabold text-[#0A1628]">
          Suivi des candidats
        </h1>
        <select
          value={filterJobId}
          onChange={(e) => setFilterJobId(e.target.value)}
          className="border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-[#0A1628] bg-white focus:outline-none focus:ring-2 focus:ring-[#00C2A8]"
        >
          <option value="">Toutes les offres</option>
          {jobs.map((job) => (
            <option key={job.id} value={job.id}>{job.title}</option>
          ))}
        </select>
      </div>

      <DragDropContext onDragEnd={onDragEnd}>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {columns.map((col) => {
            const colCandidates = getColumnCandidates(col.key)
            return (
              <div key={col.key} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className={`px-4 py-3 border-b border-gray-100 ${col.bg}`}>
                  <h2 className={`font-semibold text-sm ${col.color}`}>
                    {col.label}
                    <span className="ml-2 bg-white/60 px-1.5 py-0.5 rounded-full text-xs">
                      {colCandidates.length}
                    </span>
                  </h2>
                </div>

                <Droppable droppableId={col.key}>
                  {(provided, snapshot) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.droppableProps}
                      className={`p-3 min-h-32 space-y-2 transition-colors ${
                        snapshot.isDraggingOver ? 'bg-gray-50' : ''
                      }`}
                    >
                      {colCandidates.map((candidate, index) => (
                        <Draggable key={candidate.id} draggableId={candidate.id} index={index}>
                          {(provided, snapshot) => (
                            <div
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                              className={`bg-white border rounded-xl p-3 cursor-grab active:cursor-grabbing transition-shadow ${
                                snapshot.isDragging
                                  ? 'shadow-lg border-[#00C2A8]'
                                  : 'border-gray-100 shadow-sm hover:shadow-md'
                              }`}
                            >
                              <p className="font-semibold text-[#0A1628] text-sm leading-tight mb-1">
                                {candidate.candidate_name}
                              </p>
                              {candidate.job_postings?.title && (
                                <p className="text-xs text-gray-400 mb-2 truncate">
                                  {candidate.job_postings.title}
                                </p>
                              )}
                              <div className="flex items-center gap-1">
                                <div className="flex-1 bg-gray-100 rounded-full h-1.5">
                                  <div
                                    className="h-1.5 rounded-full"
                                    style={{
                                      width: `${candidate.match_score}%`,
                                      backgroundColor:
                                        candidate.match_score >= 80
                                          ? '#4ade80'
                                          : candidate.match_score >= 60
                                          ? '#facc15'
                                          : '#f87171',
                                    }}
                                  />
                                </div>
                                <span className="text-xs font-bold text-gray-500">
                                  {candidate.match_score}%
                                </span>
                              </div>
                            </div>
                          )}
                        </Draggable>
                      ))}
                      {provided.placeholder}
                      {colCandidates.length === 0 && !snapshot.isDraggingOver && (
                        <p className="text-xs text-gray-300 text-center py-4">Aucun candidat</p>
                      )}
                    </div>
                  )}
                </Droppable>
              </div>
            )
          })}
        </div>
      </DragDropContext>
    </div>
  )
}
