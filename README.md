# ALI AI COMPANY

A virtual AI company with a living pixel office, agent orchestration workspace, and user-managed provider API keys.

## Run

- Node.js 20+
- `npm install`
- `npm run dev`
- Open http://localhost:3000

## Deploy to Vercel
Import this repository into Vercel. No server secrets are required for the browser-based prototype. Provider API keys are stored in local browser storage and never committed.

## Providers
Groq, OpenRouter, NVIDIA NIM and Cohere. API access, free quotas and model availability vary by provider and can change. Keys are stored locally in the browser.

## Safety
Do not use this prototype on shared devices. Browser-local storage is not a secure secrets vault. Avoid placing sensitive data in agent prompts.
