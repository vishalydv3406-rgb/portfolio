# Vishal Yadav | Software engineering portfolio

[Live portfolio](https://vishal-yadav-3406.vercel.app) · [Public résumé](https://vishal-yadav-3406.vercel.app/resume.pdf)

Explore eight projects by specialty, open engineering notes on each card, or follow a skill to its case studies. Each architecture diagram has selectable stages. Press Ctrl+K or Cmd+K for navigation.

## Local setup

Use Node 24 and npm. Run `npm ci` and `npm run dev`, then open http://localhost:3000.

## Content

Edit data/profile.json for project evidence. Keep repository slugs stable to preserve URLs. Set display order, captions, roles, evidence and skill groups in app/work.ts. The first three entries there are featured. Keep app/Knot.tsx links aligned. Update the WebP files in public and the examples in data/sample.json from reproducible output. Skill examples live in app/Skills.tsx. Technology marks in public/skills.svg are from [Simple Icons](https://simpleicons.org/) and belong to their respective owners. Replace public/resume.pdf only with the public version. The build runs scripts/sync.mjs to prepare a fallback snapshot.

## Daily statistics

Vercel Cron calls /api/stats at 01:00 UTC daily in production, even without Git activity or visitors. On Hobby the job may run anywhere in that hour (06:30 to 07:30 IST). Each public source uses its own runtime cache entry. The first request in a new daily window also refreshes stale data if necessary. Requests cannot override the profile or force refreshes. Failed reads retain the prior timestamp, with an hourly retry window. Cache eviction falls back to the build snapshot. Open tabs recheck hourly. The downloadable PDF and curated projects are maintained separately.

Check the two updated fields at https://vishal-yadav-3406.vercel.app/api/stats and compare them to the coding dashboard after a scheduled run.

## Checks

Run `npm test`, `npm run lint` and `npm run build`. Start the production build with `npm start -- -H 127.0.0.1 -p 3368`. Create reports/ and run `node scripts/qa.mjs` with Chrome installed. This checks project filters, skills, keyboard navigation, résumé downloads, accessibility and case studies at multiple screen widths. Set REFRESH_OG=1 to update public/og.png. Set PORTFOLIO_URL to test a different local port.

## Deployment

Push to `main` to trigger a production build on Vercel. After the build succeeds, Vercel serves the new version at [vishal-yadav-3406.vercel.app](https://vishal-yadav-3406.vercel.app). Check the deployment's commit SHA against `git rev-parse HEAD` when verifying a release.

Uses the Vercel Next.js preset. The canonical origin comes from SITE_URL or data/profile.json. Verify the public PDF and metadata after publishing.
