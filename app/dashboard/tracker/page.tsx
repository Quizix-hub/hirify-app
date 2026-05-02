import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import TrackerClient from './TrackerClient'

export default async function TrackerPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data: profile } = await supabase
    .from('profiles')
    .select('company_id')
    .eq('id', user.id)
    .single()

  const companyId = profile?.company_id

  const { data: jobs } = await supabase
    .from('job_postings')
    .select('id, title')
    .eq('company_id', companyId)
    .order('created_at', { ascending: false })

  const { data: candidates } = await supabase
    .from('candidates')
    .select('id, candidate_name, match_score, stage, job_id, job_postings(title)')
    .eq('company_id', companyId)
    .eq('relevant', true)
    .order('match_score', { ascending: false })

  // Supabase returns joined tables as arrays; flatten to match the expected shape
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const normalized = (candidates ?? []).map((c: any) => ({
    ...c,
    job_postings: Array.isArray(c.job_postings) ? (c.job_postings[0] ?? null) : c.job_postings,
  }))

  return <TrackerClient jobs={jobs ?? []} candidates={normalized} />
}
