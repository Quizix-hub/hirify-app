import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import CandidatesClient from './CandidatesClient'

interface Props {
  params: Promise<{ id: string }>
}

export default async function CandidatesPage({ params }: Props) {
  const { id: jobId } = await params
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data: profile } = await supabase
    .from('profiles')
    .select('company_id')
    .eq('id', user.id)
    .single()

  const { data: job } = await supabase
    .from('job_postings')
    .select('*')
    .eq('id', jobId)
    .eq('company_id', profile?.company_id)
    .single()

  if (!job) redirect('/dashboard/jobs')

  const { data: candidates } = await supabase
    .from('candidates')
    .select('*')
    .eq('job_id', jobId)
    .eq('company_id', profile?.company_id)
    .order('match_score', { ascending: false })

  return <CandidatesClient job={job} candidates={candidates ?? []} />
}
