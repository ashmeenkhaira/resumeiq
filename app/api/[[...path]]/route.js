import Groq from 'groq-sdk'
import { NextResponse } from 'next/server'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const model = 'llama-3.3-70b-versatile'

const systemPrompt = `You are a senior technical recruiter with 10 years experience at FAANG companies. Analyze resumes against job descriptions with brutal honesty. Generate interview questions that probe exactly where candidates are weak. Be specific, not generic. Compare only supplied text, never invent experience, metrics, skills, or qualifications. Rewrites may only reframe existing evidence.`

const validInput = (value) =>
  typeof value === 'string' &&
  value.trim().length >= 40 &&
  value.trim().length <= 30000

export async function POST(request) {
  try {
    const body = await request.json()
    const resume = body?.resume?.trim()
    const jobDescription = body?.jobDescription?.trim()

    if (!validInput(resume) || !validInput(jobDescription)) {
      return NextResponse.json(
        { error: { code: 'INVALID_INPUT', message: 'Both fields need at least 40 characters.' } },
        { status: 400 }
      )
    }

    if (!process.env.GROQ_API_KEY?.trim()) {
      return NextResponse.json(
        { error: { code: 'GROQ_CREDENTIALS_PENDING', message: 'Add GROQ_API_KEY to .env to enable analysis.', retryable: true } },
        { status: 503 }
      )
    }

    const groq = new Groq({ apiKey: process.env.GROQ_API_KEY.trim() })

    const completion = await groq.chat.completions.create({
      model,
      temperature: 0.15,
      max_completion_tokens: 5000,
      response_format: { type: 'json_object' },
      messages: [
        { role: 'system', content: systemPrompt },
        {
          role: 'user',
          content: `Return one JSON object with exactly these keys: summary (string), overall_match_score (number 0-100), categories (array of objects with name, score, detail), gaps (array of objects with requirement, severity as Critical|Good to Have|Minor, why_it_matters, evidence), interviewer_questions (array of 8-10 objects with question, why_theyre_asking, strong_answer_should_cover), resume_bullet_rewrites (array of objects with original_bullet, rewritten_bullet, rationale).

RESUME:
${resume}

JOB DESCRIPTION:
${jobDescription}`,
        },
      ],
    })

    const content = completion.choices?.[0]?.message?.content
    if (!content) throw new Error('EMPTY_MODEL_RESPONSE')

    let data
    try {
      data = JSON.parse(content)
    } catch {
      return NextResponse.json(
        { error: { code: 'INVALID_MODEL_JSON', message: 'Analysis returned unreadable result. Please retry.' } },
        { status: 502 }
      )
    }

    return NextResponse.json({ data, model })
  } catch (error) {
    console.error('resume analysis failed', error instanceof Error ? error.message : 'unknown error')
    const status = error?.status === 429 ? 429 : 500
    return NextResponse.json(
      { error: { code: status === 429 ? 'RATE_LIMITED' : 'ANALYSIS_FAILED', message: status === 429 ? 'Too many requests. Try again shortly.' : 'Analysis could not be completed.' } },
      { status }
    )
  }
}

export async function GET() {
  return NextResponse.json({
    service: 'ResumeIQ analyzer',
    aiReady: Boolean(process.env.GROQ_API_KEY?.trim()),
    model,
  })
}
