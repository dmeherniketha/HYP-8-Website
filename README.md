# HYP 8.0 — Hack Your Potential

The official single-page hackathon website for **HYP 8.0**, the 24-hour hackathon organized by the **HITAM Hackathon Club (HHC)**.

## Quick Start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Updating Event Content

All editable event details live in one file: **`src/data/eventData.js`**.

Update:
- **Event date & countdown:** `eventConfig.eventDateIso`, `eventConfig.eventDateConfirmed`, `eventConfig.eventDateLabel`
- **Venue:** `eventConfig.venue`
- **Registration link & fees:** `eventConfig.registration` (set `isPreviousEditionLink: false` once the live HYP 8.0 link is active)
- **Domains & problem statements:** `domains`
- **24-hour sprint phases & stats:** `sprintStats`, `sprintPhases`
- **Schedule:** `scheduleMeta`, `scheduleItems`
- **Prizes:** `prizesMeta`, `prizeTiers`, `extraRewards`
- **Organizing crew:** `crewMeta`, `crewMembers` (drop local image imports or verified URLs into `photo`)
- **Sponsors & partners:** `sponsorSlots`, `previousPartnersRef`
- **FAQs:** `faqs`

## Easter Egg

Press `` ` `` or `Ctrl+K` (`Cmd+K` on Mac), or click the terminal icon in the navbar/footer, to launch the interactive **HHC Console** (`help`, `about`, `hyp8`, `domains`, `schedule`, `prizes`, `crew`, `register`, `clear`, `exit`).

## Reference Notes

Items marked as **HYP 7.0 Reference** or **TBA** are intentionally unconfirmed placeholders carried from `https://hyp-7-0.vercel.app/` so no dates, prizes, sponsors, or links are fabricated.

## Stack

- React 19 + Vite 6
- Tailwind CSS v4
- Framer Motion (respects `prefers-reduced-motion`)
- Lucide React
- Rollup WASM override (`@rollup/wasm-node`) in `package.json` for Windows Application Control compatibility
