'use client'

import { useMemo, useState } from 'react'
import { useSession, signIn, signOut } from 'next-auth/react'

const starterResume = `Senior product engineer with 6 years of experience building React and Node.js products. Led a team of 4 engineers to ship a multi-tenant analytics platform, improving activation by 24%. Comfortable with PostgreSQL, REST APIs, CI/CD, and mentoring.`

const starterJd = `We are looking for a Senior Full-Stack Engineer to build reliable, scalable products. You will design distributed systems, own observability and cloud infrastructure, collaborate with product, and coach engineers. Experience with TypeScript, React, Node.js, AWS, Kubernetes, and system design is preferred.`

const severityStyle = {
  Critical: 'border-rose-400/30 bg-rose-400/[0.07] text-rose-200',
  'Good to Have': 'border-amber-300/30 bg-amber-300/[0.07] text-amber-100',
  Minor: 'border-emerald-300/30 bg-emerald-300/[0.07] text-emerald-100',
}

function GoogleIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
    </svg>
  )
}

function ScoreRing({ score = 0 }) {
  const circumference = 2 * Math.PI * 52
  return (
    <div className="relative h-36 w-36 shrink-0">
      <svg className="h-full w-full -rotate-90" viewBox="0 0 120 120">
        <circle cx="60" cy="60" r="52" fill="none" stroke="currentColor" strokeWidth="9" className="text-white/10" />
        <circle cx="60" cy="60" r="52" fill="none" stroke="currentColor" strokeWidth="9" strokeLinecap="round"
          className="text-cyan-300 transition-all duration-1000"
          strokeDasharray={circumference}
          strokeDashoffset={circumference - (circumference * score) / 100}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <strong className="text-3xl text-white">{score}</strong>
        <span className="text-[10px] uppercase tracking-[0.2em] text-slate-400">match score</span>
      </div>
    </div>
  )
}

function SignInPage() {
  return (
    <main className="min-h-screen bg-[#080d18] text-slate-200 flex flex-col">
      {/* Background glows */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute right-0 bottom-0 h-[400px] w-[400px] rounded-full bg-violet-500/10 blur-3xl" />
        <div className="absolute left-1/2 top-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400/5 blur-3xl" />
      </div>

      {/* Nav */}
      <nav className="relative flex items-center justify-between px-6 py-5 sm:px-10">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-300 font-black text-slate-950">R</div>
          <span className="font-semibold tracking-tight text-white">Resume<span className="text-cyan-300">IQ</span></span>
        </div>
        <div className="hidden rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-slate-400 sm:block">
          Evidence over keywords <span className="ml-1 text-cyan-300">✦</span>
        </div>
      </nav>

      {/* Hero + Sign-in card */}
      <div className="relative flex flex-1 flex-col items-center justify-center px-5 py-16 text-center">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-cyan-300">The smarter job match</p>
        <h1 className="text-4xl font-semibold leading-[1.05] tracking-[-0.04em] text-white sm:text-6xl">
          Know exactly where<br /><span className="text-slate-500">you stand.</span>
        </h1>
        <p className="mt-5 max-w-lg text-base leading-7 text-slate-400">
          ResumeIQ reads the story behind your experience, finds the gaps that matter, and prepares you for the questions you will actually get asked.
        </p>

        {/* Sign-in card */}
        <div className="mt-12 w-full max-w-sm rounded-3xl border border-white/10 bg-white/[0.045] p-8 shadow-2xl shadow-black/30 backdrop-blur">
          <div className="mb-6 flex flex-col items-center gap-2">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-300 font-black text-2xl text-slate-950">R</div>
            <h2 className="text-lg font-semibold text-white">Sign in to ResumeIQ</h2>
            <p className="text-xs text-slate-500">Your personal career match analyser</p>
          </div>

          <button
            onClick={() => signIn('google')}
            className="flex w-full items-center justify-center gap-3 rounded-xl border border-white/10 bg-white/[0.06] px-5 py-3.5 text-sm font-medium text-white transition hover:border-cyan-300/40 hover:bg-white/[0.1] active:scale-[0.98]"
          >
            <GoogleIcon />
            Continue with Google
          </button>

          <p className="mt-6 text-center text-[11px] leading-5 text-slate-600">
            By continuing, you agree to our terms of service.<br />No password required.
          </p>
        </div>

        {/* Feature pills */}
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {[['◎', 'Semantic matching'], ['⌁', 'Gap intelligence'], ['↗', 'Interview ready']].map(([icon, label]) => (
            <span key={label} className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 text-xs text-slate-400">
              <span className="text-cyan-300">{icon}</span>{label}
            </span>
          ))}
        </div>
      </div>
    </main>
  )
}

export default function App() {
  const { data: session, status } = useSession()
  const [resume, setResume] = useState('')
  const [jobDescription, setJobDescription] = useState('')
  const [result, setResult] = useState(null)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)
  const [openQuestion, setOpenQuestion] = useState(0)

  const canAnalyze = resume.trim().length >= 40 && jobDescription.trim().length >= 40

  const wordStats = useMemo(() => ({
    resume: resume.trim() ? resume.trim().split(/\s+/).length : 0,
    jd: jobDescription.trim() ? jobDescription.trim().split(/\s+/).length : 0,
  }), [resume, jobDescription])

  const analyze = async () => {
    setLoading(true)
    setError(null)
    setResult(null)
    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resume, jobDescription }),
      })
      const body = await response.json()
      if (!response.ok) throw new Error(body?.error?.message || 'Analysis failed')
      setResult(body.data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  // Loading state — avoid flash of sign-in screen for already-authenticated users
  if (status === 'loading') {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#080d18]">
        <div className="flex flex-col items-center gap-4">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-white/10 border-t-cyan-300" />
          <span className="text-xs text-slate-500">Loading…</span>
        </div>
      </main>
    )
  }

  // Not signed in — show landing / sign-in page
  if (!session) return <SignInPage />

  // Signed in — show the full dashboard
  return (
    <main className="min-h-screen bg-[#080d18] text-slate-200">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-40 -top-40 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute right-0 top-1/3 h-80 w-80 rounded-full bg-violet-500/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 py-7 sm:px-8 lg:py-10">
        <nav className="mb-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-300 font-black text-slate-950">R</div>
            <span className="font-semibold tracking-tight text-white">Resume<span className="text-cyan-300">IQ</span></span>
          </div>

          <div className="flex items-center gap-3">
            {session.user?.image && (
              <img
                src={session.user.image}
                alt={session.user.name || 'User'}
                className="h-8 w-8 rounded-full ring-2 ring-cyan-300/40"
              />
            )}
            <span className="hidden text-sm text-slate-300 sm:block">{session.user?.name}</span>
            <button
              onClick={() => signOut()}
              className="rounded-lg border border-white/10 px-3 py-1.5 text-xs text-slate-400 transition hover:border-rose-400/40 hover:text-rose-300"
            >
              Sign out
            </button>
          </div>
        </nav>

        <header className="mb-10 max-w-3xl">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-cyan-300">The smarter job match</p>
          <h1 className="text-4xl font-semibold leading-[1.05] tracking-[-0.04em] text-white sm:text-6xl">
            Know exactly where<br /><span className="text-slate-500">you stand.</span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-slate-400">
            ResumeIQ reads the story behind your experience, finds the gaps that matter, and prepares you for the questions you will actually get asked.
          </p>
        </header>

        <section className="rounded-3xl border border-white/10 bg-white/[0.045] p-4 shadow-2xl shadow-black/20 sm:p-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-medium text-white">Your inputs</h2>
              <p className="mt-1 text-xs text-slate-500">Paste text to begin an evidence-based comparison.</p>
            </div>
            <button onClick={() => { setResume(starterResume); setJobDescription(starterJd) }}
              className="rounded-lg border border-white/10 px-3 py-2 text-xs text-slate-400 transition hover:border-cyan-300/40 hover:text-cyan-200">
              Use sample inputs
            </button>
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            <label className="group rounded-2xl border border-white/10 bg-[#0b1220] p-4 focus-within:border-cyan-300/50">
              <span className="mb-3 flex justify-between text-xs font-medium text-slate-400">
                <span>01 / Resume</span><span>{wordStats.resume} words</span>
              </span>
              <textarea value={resume} onChange={(e) => setResume(e.target.value)}
                placeholder="Paste your resume content here…"
                className="min-h-56 w-full resize-none bg-transparent text-sm leading-6 text-slate-200 outline-none placeholder:text-slate-600" />
            </label>

            <label className="group rounded-2xl border border-white/10 bg-[#0b1220] p-4 focus-within:border-cyan-300/50">
              <span className="mb-3 flex justify-between text-xs font-medium text-slate-400">
                <span>02 / Job description</span><span>{wordStats.jd} words</span>
              </span>
              <textarea value={jobDescription} onChange={(e) => setJobDescription(e.target.value)}
                placeholder="Paste the role you are applying for…"
                className="min-h-56 w-full resize-none bg-transparent text-sm leading-6 text-slate-200 outline-none placeholder:text-slate-600" />
            </label>
          </div>

          <div className="mt-5 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <p className="text-xs text-slate-500">
              {canAnalyze ? 'Ready to uncover your strongest angle.' : 'Add at least 40 characters in both fields.'}
            </p>
            <button onClick={analyze} disabled={!canAnalyze || loading}
              className="w-full rounded-xl bg-cyan-300 px-6 py-3 text-sm font-bold text-slate-950 transition hover:bg-cyan-200 disabled:cursor-not-allowed disabled:opacity-40 sm:w-auto">
              {loading ? 'Reading your story…' : 'Analyze my match →'}
            </button>
          </div>
        </section>

        {error && (
          <div className="mt-5 rounded-2xl border border-amber-300/25 bg-amber-300/[0.07] p-4 text-sm text-amber-100">
            <span className="mr-2">✦</span>{error}
          </div>
        )}

        {!result && !error && (
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {[['◎', 'Semantic matching', 'Understand meaning and transferable experience, not just word overlap.'],
              ['⌁', 'Gap intelligence', 'See what is missing, why it matters, and how serious each gap is.'],
              ['↗', 'Interview ready', 'Practice questions designed around your exact weak points.']
            ].map(([icon, title, desc]) => (
              <div key={title} className="rounded-2xl border border-white/10 p-5">
                <div className="mb-8 text-cyan-300">{icon}</div>
                <h3 className="text-sm font-medium text-white">{title}</h3>
                <p className="mt-2 text-xs leading-5 text-slate-500">{desc}</p>
              </div>
            ))}
          </div>
        )}

        {result && (
          <section className="mt-8 space-y-4">
            <div className="grid gap-4 rounded-3xl border border-cyan-300/20 bg-cyan-300/[0.06] p-6 md:grid-cols-[auto_1fr] md:items-center">
              <ScoreRing score={result.overall_match_score} />
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">Your signal</p>
                <h2 className="text-2xl font-semibold text-white">{result.summary}</h2>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {(result.categories || []).map((cat) => (
                    <div key={cat.name}>
                      <div className="mb-1 flex justify-between text-xs">
                        <span className="text-slate-400">{cat.name}</span>
                        <span className="text-white">{cat.score}%</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-white/10">
                        <div className="h-full rounded-full bg-cyan-300" style={{ width: `${cat.score}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid gap-4 lg:grid-cols-2">
              <div className="rounded-3xl border border-white/10 bg-white/[0.035] p-6">
                <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">01 / Gaps to close</p>
                <div className="space-y-3">
                  {(result.gaps || []).map((gap) => (
                    <article key={gap.requirement} className={`rounded-2xl border p-4 ${severityStyle[gap.severity] || severityStyle.Minor}`}>
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="font-medium text-white">{gap.requirement}</h3>
                        <span className="shrink-0 text-[10px] font-bold uppercase tracking-wider">{gap.severity}</span>
                      </div>
                      <p className="mt-2 text-sm leading-6 text-slate-300">{gap.why_it_matters}</p>
                      {gap.evidence && (
                        <p className="mt-3 border-t border-white/10 pt-3 text-xs text-slate-500">Evidence: {gap.evidence}</p>
                      )}
                    </article>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/[0.035] p-6">
                <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">02 / Interview simulation</p>
                <div className="space-y-2">
                  {(result.interviewer_questions || []).map((q, i) => (
                    <div key={q.question} className="rounded-xl border border-white/10">
                      <button onClick={() => setOpenQuestion(openQuestion === i ? -1 : i)}
                        className="flex w-full items-center justify-between gap-4 p-4 text-left text-sm font-medium text-white">
                        <span><span className="mr-3 text-xs text-cyan-300">0{i + 1}</span>{q.question}</span>
                        <span className="text-lg text-slate-500">{openQuestion === i ? '−' : '+'}</span>
                      </button>
                      {openQuestion === i && (
                        <div className="space-y-3 px-4 pb-4 text-xs leading-5 text-slate-400">
                          <p><strong className="text-slate-200">Why they are asking:</strong> {q.why_theyre_asking}</p>
                          <p><strong className="text-slate-200">Strong answer should cover:</strong> {q.strong_answer_should_cover}</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/[0.035] p-6">
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">03 / Rewrite with evidence</p>
              <div className="grid gap-4 md:grid-cols-2">
                {(result.resume_bullet_rewrites || []).map((r) => (
                  <article key={r.original_bullet} className="rounded-2xl bg-[#0b1220] p-4">
                    <p className="text-xs text-slate-600">Original</p>
                    <p className="mt-1 text-sm text-slate-500">{r.original_bullet}</p>
                    <p className="mt-4 text-xs text-cyan-300">Suggested reframe</p>
                    <p className="mt-1 text-sm leading-6 text-white">{r.rewritten_bullet}</p>
                    <p className="mt-3 text-xs leading-5 text-slate-500">{r.rationale}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        <footer className="mt-14 flex flex-col justify-between gap-2 border-t border-white/10 pt-5 text-xs text-slate-600 sm:flex-row">
          <span>ResumeIQ / Built for the thoughtful applicant</span>
          <span>AI-assisted · Evidence-led · No invented experience</span>
        </footer>
      </div>
    </main>
  )
}
