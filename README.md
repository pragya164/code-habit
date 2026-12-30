# ABTalks Challenge(60 days challenge)

> **Build Every Day. Get Hired Faster.**

A premium, mobile-first 60-day coding challenge platform for Indian college
students. Build one project a day, keep a public GitHub streak alive, post your
progress on LinkedIn — and turn consistency into projects, visibility, and
internship offers.

Built like a real funded startup: dark-purple glassmorphism UI, Duolingo-style
streak energy, and a signature **Momentum Score** that makes consistency feel
like a game worth not losing.

---

## ✨ Why ABTalks Challenge

Most students don't lack talent — they lack **consistency**. They start "100
days of code" and quit by week three. ABTalks reframes the whole thing:

| Problem | ABTalks fix |
| --- | --- |
| No accountability | A public streak that's painful to break |
| Don't know what to build | A curated daily challenge for every track |
| Motivation dies fast | Gamified Momentum Score + badges + leaderboard |
| Invisible to recruiters | GitHub commits + LinkedIn posts as living proof |
| Streak broken | Recovery challenge lets you bounce back same-day |

---

## 🚀 The Student Journey

```
Day 1 → Pick a track (Web / AI / Data / Mobile / Cyber)
       → Build today's project
       → Submit GitHub repo + commit URL
       → Post on LinkedIn
       → Streak grows → badges unlock → leaderboard climbs
       → Day 60 → full portfolio + recruiter-proof track record
```

Every screen answers the four questions students ask late at night:

1. **What should I build today?**
2. **Am I keeping my streak alive?**
3. **How much progress have I made?**
4. **What do I gain if I keep going?**

---

## 📱 Screens (Routes)

| Route | What it does |
| --- | --- |
| `/` | **Landing** — glowing violet-arc hero, animated trust counters (10,000+ students), 6-step "How it works", 5 challenge tracks, student success stories, GitHub-style compounding graph, final CTA. |
| `/dashboard` | **Command center** — "Good Evening, Rahul 👋", animated streak flame, 18/60 progress bar, today's challenge card, contribution heatmap, **Momentum Score** gauge, achievements, top-5 leaderboard. |
| `/day/12` | **Challenge day** — Day 12: "Build a Responsive Portfolio Website". Learning outcomes, interactive checklist, resources, and a premium submission form. Doubles as the **recovery challenge** for missed Day 12. |

> Paths are exactly `/`, `/dashboard`, and `/day/:dayId` — powered by TanStack
> Router's file-based routing.

---

## ⭐ Signature Feature: Momentum Score

A custom metric (the heart of ABTalks) that distills consistency into one
number a student can obsess over:

```text
Momentum = consistency × 50% + streak health × 20% + completion × 30%
```

| Score | Tier |
| --- | --- |
| 85+ | 🔥 Unstoppable |
| 60–84 | On Fire |
| 30–59 | Building Steam |
| < 30 | Warming Up |

Rendered as a glowing circular gauge on the dashboard.

---

## 🎨 Design System

A hand-tuned dark-purple theme in `src/styles.css` — the whole brand lives in
semantic `oklch` tokens (no hardcoded colors in components).

| Token | Hex |
| --- | --- |
| Background | `#0F0A19` |
| Card / Surface | `#181028` / `#221536` |
| Primary / Accent | `#5B21B6` / `#A855F7` |
| Secondary text | `#C4B5FD` |
| Border | `#35214F` |
| Success / Warn / Error | `#22C55E` / `#F59E0B` / `#EF4444` |

**Typography** — Space Grotesk (display) + DM Sans (body). **Feel** — Linear,
Raycast, Duolingo, GitHub's contribution graph. Glassmorphism cards, soft
glows, rounded corners, Framer Motion micro-interactions, and a mobile-first
layout tuned to **390px**.

---

## 🧩 Tech Stack

| Layer | Choice |
| --- | --- |
| Framework | React 19 + TanStack Start (full-stack, file-based routing) |
| Language | TypeScript |
| Build | Vite 7 |
| Styling | Tailwind CSS v4 + custom `oklch` design tokens |
| UI primitives | shadcn/ui (Radix) + `lucide-react` icons |
| Animation | Framer Motion |
| Forms | React Hook Form + Zod validation |
| Data | Mock data in `src/lib/data.ts`, user state in `localStorage` (`abtalks-*`) |
| Backend | None — fully static, no auth, no database |

---

## 🏗️ Project Structure

```text
src/
├── components/
│   ├── landing/        # Hero, TrustBar, HowItWorks, Tracks, Testimonials…
│   ├── challenge/      # Checklist, SubmissionForm
│   ├── BottomNav.tsx   # Mobile-first bottom navigation
│   ├── MomentumRing.tsx# Circular Momentum Score gauge
│   ├── StreakFlame.tsx # Animated streak flame
│   ├── ContributionGraph.tsx # GitHub-style heatmap
│   └── …               # Reveal, AnimatedCounter, PhoneMockup
├── lib/
│   ├── data.ts         # Student state, challenges, tracks, badges
│   └── utils.ts
└── routes/
    ├── index.tsx       # Landing (/)
    ├── dashboard.tsx   # Dashboard (/dashboard)
    └── day.$dayId.tsx  # Challenge day (/day/12)
```

---

## 🔧 Getting Started

```bash
# 1. Install dependencies
npm i            # or: bun install

# 2. Start the dev server
npm run dev

# 3. Open http://localhost:3000
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Start dev server with HMR |
| `npm run build` | Production build |
| `npm run build:dev` | Development-mode build |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |
| `npm run format` | Format with Prettier |

---

## 🔁 localStorage keys

All user state persists in the browser — no backend required.

- `abtalks-*` — checklist progress, submission drafts, profile, reflection

---

## ♿ Accessibility & SEO

- **WCAG AA** contrast, keyboard navigation, visible focus rings, labeled forms
- Screen-reader-friendly semantic HTML, `prefers-reduced-motion` support
- Per-route dynamic titles, meta descriptions, Open Graph & Twitter cards
- `Organization` JSON-LD + `Course` structured data
- Canonical URLs, `sitemap.xml`, `robots.txt`

---

## 🧠 Mock data & edge cases handled

The narrative student **Rahul** (Day 20 of 60) exercises every real-world case:

- ✅ Completed days & an active streak
- ⚠️ A **missed day (Day 12)** → triggers the recovery-challenge flow
- 🆕 New-student empty states (no streak / no badges / placeholder avatar)
- 📝 Profile-completion prompts

---

## 📄 License

This is a private product prototype built with [Lovable](https://lovable.dev).

---

_Made with 💜 for every student who keeps showing up — one commit at a time._
