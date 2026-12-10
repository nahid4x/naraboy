# NAHID Portfolio

Next.js (App Router) + TypeScript + Tailwind. Deploy target: Vercel.

## Run
```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Structure
- `src/lib/site.ts` verified public info (edit only with confirmed details)
- `src/app/` pages, metadata, robots, sitemap, 404, `api/contact` skeleton
- `next.config.ts` security headers (CSP starts permissive for inline scripts; tighten with nonces later)
- `docs/SAFETY_SECTION.md` safety and verification rules (append to SPEC.md)
- `.env.example` required variables (names only)

## Status
Base project only. Hero, 3D, sections, and the contact provider come after design approval.
