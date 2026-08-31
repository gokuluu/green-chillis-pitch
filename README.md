# Green Chillis — Interactive Pitch Deck (V1 Foundation)

A scroll-driven, 12-scene interactive sales experience for university decision-makers,
built per the internal Build Brief & Execution Playbook (v1.0, Aug 2026).

This is the **Phase 1 project foundation**: design tokens, responsive shell,
persistent scene navigation, typed content layer, reusable primitives, and
placeholder implementations of all 12 scenes (Hero, Operating Model and
Markets are functionally interactive; the rest are structurally complete and
waiting on approved content).

## Status

- ✅ Scenes 01 (Hero), 03 (Operating Model) and 04 (Markets) are interactive.
- ✅ Scenes 02, 05, 06, 07 are built with real structure and placeholder copy from the brief.
- ⏳ Scenes 08 (Clients), 09 (Case Studies), 11 (Team) render an explicit
  "approved content required" state — no invented logos, metrics, or bios.
- ⏳ Scene 10 (Intelligence) shows illustrative sample signals, clearly labeled.
- ⏳ Contact form (Scene 12) submits client-side only — wire up a real form
  provider/server action once approved.

**No fabricated statistics, client outcomes, or case studies are included
anywhere.** Every "requires approval" spot is marked in the content files and
on-screen.

## Requirements

- Node.js 20+ (built and tested on Node 22)
- npm

## Getting started

```bash
npm install
npm run dev
```

Visit http://localhost:3000

```bash
npm run build   # production build
npm run start   # run the production build locally
npm run lint    # eslint
```

## Folder structure

```
src/
  app/
    layout.tsx        # root layout, fonts, <Nav />
    page.tsx           # assembles all 12 scenes in order
    globals.css         # design tokens (colors, type, spacing) via Tailwind v4 @theme
  components/
    Nav.tsx             # persistent desktop scene nav + mobile menu/progress bar
    primitives/          # Section, Container, Cta, Reveal — shared building blocks
    diagrams/             # NetworkField (hero signature visual)
    scenes/                # one component per scene (Hero, Problem, OperatingModel, ...)
  content/                  # ALL business content lives here — edit these, not components
    site.ts                  # taglines, CTAs, capability flow, scene registry
    markets.ts                # per-market status, description, activity tags
    capabilities.ts            # 6 capability groups + items
    clients.ts                  # client roster (empty until approved)
    caseStudies.ts                # case studies (empty until approved)
    team.ts                        # team members (empty until approved)
    metrics.ts                      # illustrative intelligence signals
    timeline.ts                      # 0-30-60-90-180 launch stages
```

## How to update content

- **Markets** — edit `src/content/markets.ts`. Each market has a `status`
  (`active-office`, `direct-activity`, `agent-activity`, `opportunity`,
  `case-study`), a description, activity tags and proof points. Leave
  `publicApproval: false` and the description as
  "Market information being updated." until approved.
- **Capabilities** — edit `src/content/capabilities.ts`. Six groups, 3-6 items each.
- **Clients** — add objects to the `clients` array in `src/content/clients.ts`
  once logo files (place under `public/clients/`) and permission status are confirmed.
- **Case studies** — add objects to `src/content/caseStudies.ts` using the
  intake template in the build brief (situation, intervention, scope, approved
  metrics, result, evidence owner, confidentiality level).
- **Team** — add objects to `src/content/team.ts`; place photos under `public/team/`.
- **CTA destinations** — edit `primaryCta`, `secondaryCta`, and `closeCtas` in
  `src/content/site.ts`.

No business content is hard-coded inside scene components — all of it reads
from `src/content/*.ts` so non-developers can review diffs easily.

## Design system

Tokens live in `src/app/globals.css` under `:root` and are exposed to Tailwind
via `@theme inline` (Tailwind v4 CSS-based config — no `tailwind.config.js`).

- **Palette**: warm near-black base (`--gc-bg`), muted surfaces, a controlled
  green accent (`--gc-green*`) drawn from the Green Chillis brand, and a gold
  accent (`--gc-gold*`) reserved for emphasis (active nav state, hover states,
  the one highlighted operating-model node, pull quotes).
- **Type**: Fraunces (display/headlines, self-hosted via `@fontsource`) paired
  with IBM Plex Sans (body) and IBM Plex Mono (data, eyebrows, captions) — a
  deliberate editorial/technical pairing rather than a default sans stack.
- **Motion**: Framer Motion, used for scene reveals and the hero network
  animation only. All motion respects `prefers-reduced-motion` (see
  `globals.css` and the `useReducedMotion` checks in components).

## Navigation

- Desktop: persistent dot navigation, fixed to the right edge, with the
  active scene highlighted via `IntersectionObserver`.
- Mobile: a compact top bar with a scene counter, a full-screen menu overlay,
  and a bottom progress bar.
- All 12 scenes are addressable by anchor (`#hero`, `#markets`,
  `#capabilities`, etc.) so a presenter can jump directly to any scene.

## Deploying

This is a standard Next.js App Router project — deploy to Vercel (recommended)
or any Node hosting that supports Next.js.

```bash
vercel deploy
```

Set a preview URL first and confirm on desktop + mobile before promoting to
production, per the build brief's review gates.

## Known limitations / V2

See section 16 of the build brief: personalized pitch URLs, a CMS, a live
cost calculator, multi-language support, meeting analytics, password-protected
case studies, and CRM integration are intentionally out of scope for V1.

## Next steps before launch

1. Supply approved copy for Hero, Problem and Close (currently using brief-draft copy).
2. Supply approved market status/activity data for `content/markets.ts`.
3. Supply approved client logos, case studies and team bios.
4. Wire the contact form in `Close.tsx` to an approved form provider or server action.
5. Add analytics (Vercel Analytics or approved tool) and CTA click tracking.
6. Run the full acceptance checklist in section 12 of the build brief.
