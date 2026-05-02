import { GoogleGenerativeAI } from '@google/generative-ai'

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!)

export interface CVAnalysisResult {
  relevant: boolean
  match_score: number
  candidate_name: string
  key_matching_skills: string[]
  missing_skills: string[]
  experience_summary: string
  recommendation: string
}

export async function analyzeCV(
  cvText: string,
  job: {
    title: string
    description: string
    required_skills: string
    experience_level: string
  }
): Promise<CVAnalysisResult> {
  const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' })

  const prompt = `You are an expert recruiter and CV screening assistant. Your job is to evaluate a candidate's CV against a job posting.

Job Posting:
Title: ${job.title}
Description: ${job.description}
Required Skills: ${job.required_skills}
Experience Level: ${job.experience_level}

Candidate CV:
${cvText}

Respond ONLY with a valid JSON object in this exact format, no other text:
{
  "relevant": true or false,
  "match_score": a number from 0 to 100,
  "candidate_name": "extracted from CV or Unknown",
  "key_matching_skills": ["skill1", "skill2"],
  "missing_skills": ["skill1", "skill2"],
  "experience_summary": "one sentence summary of candidate experience",
  "recommendation": "one sentence explaining why they are or are not suitable"
}

Set relevant to false if the candidate's profile is completely unrelated to the job (e.g. a driver applying for an accountant role). Set match_score below 40 for weak matches.`

  const result = await model.generateContent(prompt)
  const text = result.response.text().trim()

  // Strip markdown code blocks if present
  const clean = text.replace(/^```json\s*/i, '').replace(/^```\s*/i, '').replace(/```\s*$/i, '').trim()

  return JSON.parse(clean) as CVAnalysisResult
}
