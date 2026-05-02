import { NextRequest, NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase/server'
import { analyzeCV } from '@/lib/gemini'
// eslint-disable-next-line @typescript-eslint/no-require-imports
const pdfParse = require('pdf-parse') as (buffer: Buffer) => Promise<{ text: string }>

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData()
    const file = formData.get('file') as File
    const jobId = formData.get('job_id') as string
    const companyId = formData.get('company_id') as string
    const storagePath = formData.get('storage_path') as string

    if (!file || !jobId || !companyId) {
      return NextResponse.json({ error: 'Paramètres manquants' }, { status: 400 })
    }

    const supabase = await createServiceClient()

    // Fetch job details
    const { data: job } = await supabase
      .from('job_postings')
      .select('title, description, required_skills, experience_level')
      .eq('id', jobId)
      .single()

    if (!job) {
      return NextResponse.json({ error: 'Offre introuvable' }, { status: 404 })
    }

    // Extract text from PDF
    let cvText = ''
    try {
      const buffer = Buffer.from(await file.arrayBuffer())
      const parsed = await pdfParse(buffer)
      cvText = parsed.text?.slice(0, 8000) ?? ''
    } catch {
      cvText = `Fichier: ${file.name}`
    }

    // AI analysis
    let analysis
    try {
      analysis = await analyzeCV(cvText, {
        title: job.title,
        description: job.description,
        required_skills: job.required_skills,
        experience_level: job.experience_level,
      })
    } catch {
      // Save as error state if AI fails
      await supabase.from('candidates').insert({
        company_id: companyId,
        job_id: jobId,
        cv_filename: file.name,
        cv_storage_path: storagePath,
        candidate_name: 'Erreur d\'analyse',
        relevant: false,
        match_score: 0,
        key_matching_skills: [],
        missing_skills: [],
        experience_summary: 'Analyse IA échouée pour ce CV.',
        recommendation: 'Veuillez analyser ce CV manuellement.',
        stage: 'shortlisted',
      })
      return NextResponse.json({ error: 'AI analysis failed', saved: true })
    }

    // Save to database
    await supabase.from('candidates').insert({
      company_id: companyId,
      job_id: jobId,
      cv_filename: file.name,
      cv_storage_path: storagePath,
      candidate_name: analysis.candidate_name,
      relevant: analysis.relevant,
      match_score: analysis.match_score,
      key_matching_skills: analysis.key_matching_skills,
      missing_skills: analysis.missing_skills,
      experience_summary: analysis.experience_summary,
      recommendation: analysis.recommendation,
      stage: analysis.relevant ? 'shortlisted' : 'rejected',
    })

    return NextResponse.json({ success: true, analysis })
  } catch (err) {
    console.error('process-cvs error:', err)
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 })
  }
}
