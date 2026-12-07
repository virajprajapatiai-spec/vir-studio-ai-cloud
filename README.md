# VIR STUDIO AI CLOUD

A new, standalone bilingual (ગુજરાતી + Hinglish) AI content studio dashboard.

## Safety boundaries
- This repository is separate from the legacy Softrock CRM and all existing Supabase projects.
- No legacy CRM or Supabase resources are configured or modified.
- Social publishing is approval-gated. No automatic posting is enabled.
- Never commit API keys, access tokens, passwords, or other secrets.

## Stack
- Next.js App Router + TypeScript
- Cloudflare Workers deployment (OpenNext adapter to be added in deployment phase)
- Planned: Cloudflare Agents SDK, D1, R2, and Workflows
- GitHub for source control

## Local development
```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Current status
Phase 1: repository verified.
Phase 2: initial bilingual dashboard UI scaffold.
Backend agents, authentication, database, storage, and social integrations are not connected yet.
