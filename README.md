# Resolve — Phase 1 Foundation

**Less confusion. More progress.**

Resolve is a universal problem-solving platform designed to help people understand everyday problems and turn uncertainty into practical next steps.

## Phase 1 Scope

This repository implements Phase 1: the product foundation, centralized design system, custom brand SVG identity, responsive marketing homepage, problem-entry preview workspace, and placeholder destinations for future phases.

Intentionally deferred to later phases:
- Solver workspace shell & live interaction states (Phase 2)
- Production AI engine & mode handoff (Phase 3)
- Accounts, authentication & persistent history (Phase 4)
- Curated Discover library (Phase 5)

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Verification Commands

```bash
npm run lint
npx tsc --noEmit
npx --yes tsx --test lib/resolve-preview.test.ts
npm run build
```
