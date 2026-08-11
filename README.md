# ResumeIQ

AI-powered resume vs job description analyzer with semantic matching, gap analysis, and interview simulation.

## Setup

```bash
npm install
cp .env.example .env
# Add your GROQ_API_KEY to .env
npm run dev
```

Open http://localhost:3000

## Get Groq API Key (Free)

1. Go to https://console.groq.com
2. Sign up free
3. Create API Key
4. Add to .env: GROQ_API_KEY=your_key_here

## Deploy on Vercel (Free)

1. Push to GitHub
2. Go to vercel.com → Import repo
3. Add environment variable: GROQ_API_KEY
4. Deploy

## What makes this different

- Semantic similarity via LLM, not keyword matching
- Interview questions targeted at YOUR specific gaps
- Rewrite suggestions based on existing experience only
- Severity classification with reasoning (Critical / Good to Have / Minor)
