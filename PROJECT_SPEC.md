# PROJECT_SPEC.md — Kotlin User Group Satara (KUG Satara)

> Single source of truth for **Google Antigravity**. Read this entire document before creating or modifying any file.
> Note: The user asked for a single `.rmd`/`.md` handoff file; this file is saved as `PROJECT_SPEC.md` so it matches `UNIVERSAL_HACKATHON_AI_WORKFLOW.md` without splitting into extra docs.

---

## 1. Antigravity Handoff Instructions

Execute in this exact order:

1. Inspect the workspace first. List existing files and note any conflict with Section 10.
2. Present a short implementation plan before editing or overwriting existing files.
3. Create **only** the files listed in Section 10. Do not add empty folders, build tools, CSS frameworks, or `.env.example`.
4. Implement the MVP cleanly: semantic HTML fallback first, CSS tokens second, `frontend/data/community.js` third, `frontend/app.js` fourth, `vercel.json` fifth, `tests/smoke.test.mjs` sixth, `README.md` last.
5. Never invent invite links, CFP forms, sponsors, member counts, past meetups, photos, or official JetBrains recognition.
6. Run `node --test tests/smoke.test.mjs` and verify the served site in a browser if available.
7. Report: completed vs. pending items, exact test output, integration status (configured vs. unconfigured links), limitations, required environment variable names (`none`), and exact run/test commands.
8. Do not silently change scope, stack, or folder structure.

---

## 2. Project Overview

| Field | Value |
| --- | --- |
| Community name | Kotlin User Group Satara |
| Short label | KUG Satara |
| Location | Satara, Maharashtra, India |
| Format | Free, local, developer-led meetups (talks, live code, Q&A) |
| Hosting | GitHub repository + Vercel static deployment |
| Runtime dependencies | `0` |
| Build step | None |
| Environment variables | None |

### Problem
New local user groups stall when links live only in scattered chats. Students and working developers in Satara cannot tell what topics the group covers, whether beginners are welcome, or who is accountable. Community directory reviewers also need one durable URL with clear scope, conduct rules, and honest status.

### Goals
1. Explain KUG Satara's scope in under 15 seconds.
2. Offer one primary action (**Join community**) and two secondary actions (**Propose a talk**, **See meetup status**).
3. Keep updates trivial: changing a meetup or link edits `frontend/data/community.js` only.
4. Stay truthful on day one: no fake RSVPs, no stock crowd photos, no implied JetBrains endorsement.

---

## 3. Target Users & Journeys

### Target users
- **College students (Satara & nearby):** learning Android, Kotlin syntax, or backend APIs; need beginner-safe rooms and real code walkthroughs.
- **Working engineers:** local, hybrid, or remote; want practical sessions (Compose state, coroutines, Ktor, testing) without sales pitches.
- **Speakers & venue hosts:** colleges, coworking spaces, or engineering teams checking format, audience size, and basic AV needs.
- **Community reviewers:** verifying city, organizer identity, Code of Conduct summary, and independence notice.

### User journeys
1. **Visitor -> Join:** Reads hero -> scans 4 topic tracks and meetup card -> clicks **Join community** -> opens configured `https:` invite URL in a new tab, or sees an honest disabled state (`Link opening soon`) if empty.
2. **Speaker -> Pitch:** Jumps to **Speak & Host** -> picks a format (`10 min` lightning, `30 min` session, `60 min` workshop) -> clicks **Propose a talk** -> opens form URL or `mailto:` fallback.
3. **Venue host -> Offer a room:** Checks the 4-item room checklist (projector/TV, power, Wi-Fi, `30–60` seats) -> uses host or organizer contact link.
4. **Maintainer -> Publish meetup #1:** Changes `nextMeetup.status` from `"tba"` to `"scheduled"`, fills `title`, `dateIso`, `venue`, `summary`, `rsvpUrl`, pushes to `main`, and lets Vercel serve the update.

---

## 4. Functional Requirements

| ID | Section | Required behavior |
| --- | --- | --- |
| `FR-1` | Sticky header | Left: original inline SVG mark + `Kotlin User Group Satara`. Center/right: 4 links (`About`, `Topics`, `Meetups`, `Organizers`) + 1 primary CTA. Mobile toggle button (`aria-expanded`, `aria-controls`, `Escape` closes). |
| `FR-2` | Hero | Location eyebrow (`Satara, Maharashtra · India`), single `<h1>`, 2-sentence value proposition, primary Join CTA, secondary Propose a Talk CTA, compact facts strip (`Free entry`, `Beginner-friendly`, `Code over hype`). |
| `FR-3` | About | Short explanation of how sessions work: local peers, code on screen, Q&A, zero recruiter spam. |
| `FR-4` | Topics | 4 cards: `Android & Compose`, `Kotlin Multiplatform`, `Backend (Ktor & Spring)`, `Language & Coroutines`. Each card has title, 1–2 sentence practical description, and 2–3 concrete examples. |
| `FR-5` | Meetups | Hydrated from `nextMeetup`. When `status === "tba"`, show `Inaugural meetup — date TBA` with planned starter topics and no fake date/count. When `status === "scheduled"`, show formatted date, venue, summary, and RSVP link. |
| `FR-6` | Speak & Host | Two-column layout: 3 talk formats (`10 min`, `30 min`, `60 min`) + `Propose a talk` CTA on one side; 4-item venue checklist + `Offer a venue` CTA on the other. |
| `FR-7` | Organizers & CoC | Renders `organizers[]` cards with role, short bio, and optional safe profile URL. Includes concise Code of Conduct summary (harassment-free, no recruiter pitches, beginner-safe, organizer escalation) + link to full policy when configured. |
| `FR-8` | FAQ | Native `<details>` / `<summary>` items from `faq[]` (cost, skill level, non-Android Kotlin, JetBrains affiliation). Works without JavaScript. |
| `FR-9` | Footer | City, explicit independence notice, GitHub link, email/contact link. |

---

## 5. Non-Functional Requirements

- **Performance:** Zero frameworks, zero external fonts, zero third-party scripts. Initial transfer target `< 100 KB`.
- **Accessibility:** One `<header>`, `<nav>`, `<main>`, `<footer>`; one `<h1>`; logical `<h2>`/`<h3>` order; body contrast `>= 4.5:1`; visible `:focus-visible` outline; `@media (prefers-reduced-motion: reduce)` respected.
- **SEO & sharing:** `<title>`, `<meta name="description">`, Open Graph `og:title`, `og:description`, `og:type="website"`, and `<link rel="icon" href="./favicon.svg" type="image/svg+xml">`. Do not invent a fake custom domain for `og:url` or `canonical`.
- **Resilience:** `frontend/index.html` must contain readable baseline HTML so disabling JavaScript still leaves a complete page.

---

## 6. Design System & CSS Tokens

Minimalist light surface with restrained Kotlin violet accent:

```css
:root {
  --bg: #ffffff;
  --surface: #f6f7f9;
  --surface-strong: #eceff4;
  --ink: #111318;
  --ink-muted: #4b5563;
  --border: #e5e7eb;
  --accent: #7f52ff;
  --accent-hover: #6938ef;
  --accent-soft: #f3effe;
  --radius: 12px;
  --max-width: 1080px;
  --font-sans: ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  --font-mono: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
}
```

### Layout & visual rules
- Max content width `1080px`, horizontal padding `clamp(1rem, 3vw, 2rem)`.
- Section vertical spacing `clamp(3rem, 6vw, 5rem)`.
- `<h1>`: `clamp(2rem, 4.5vw, 3.25rem)`, `line-height: 1.1`, `letter-spacing: -0.025em`.
- Body: `1rem`, `line-height: 1.6`, measure `<= 68ch`.
- Use `--accent` only for primary buttons, focus rings, and small metadata badges. Never use heavy drop shadows, neon gradients, or animated counters.
- Cards stack to 1 column at `375px`, 2 columns at `768px`, and fit cleanly at `1440px` with zero horizontal overflow.

---

## 7. Scope Boundaries

| Bucket | Items |
| --- | --- |
| **MVP** | Static landing page, `frontend/data/community.js`, safe URL hydration, native `<details>` FAQ, `vercel.json`, `tests/smoke.test.mjs`, `README.md` |
| **Later** | Past meetup archive with slide links, Marathi/English toggle, speaker index, `sitemap.xml` |
| **Out of scope** | Auth, RSVP database, payments, CMS, AI chat, analytics/cookie banners |

---

## 8. Architecture & Data Flow

```text
frontend/data/community.js   (plain ES module exports)
            │
            ▼
     frontend/app.js         (validates URLs, updates DOM via textContent)
            │
            ▼
   frontend/index.html       (semantic baseline + data-hook attributes)
```

### Hydration rules
1. Bind elements with explicit `data-*` hooks (`data-link="join"`, `data-meetup`, `data-organizers`, `data-faq`, etc.).
2. Never use `innerHTML`, `outerHTML`, or `insertAdjacentHTML` for config data. Build nodes with `document.createElement` and set text via `textContent`.
3. Format `nextMeetup.dateIso` with `Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeStyle: "short" })` only when valid; fall back to the raw string if parsing fails.

---

## 9. Catalogue Selection (`UNIVERSAL_SKELETON_CATALOGUE.md`)

### Selected
- **Root files (`README.md`, `PROJECT_SPEC.md`, `.gitignore`, `.editorconfig`, `vercel.json`):** project docs, editor rules, Vercel static config.
- **`frontend/`:** flattened static site (`index.html`, `styles.css`, `app.js`, `favicon.svg`, `data/community.js`). No `src/components/hooks/state/types` because there is no SPA framework.
- **`tests/`:** single `smoke.test.mjs` run with `node --test`.

### Excluded
`docs/`, `planning/`, `backend/`, `mobile/`, `database/`, `ai/`, `voice/`, `integrations/`, `security/`, `infra/`, `observability/`, `automation/`, `hardware/`, `assets/`, `scripts/`, `examples/` — unnecessary for a dependency-free static landing page with external links.

---

## 10. Exact Folder Tree

```text
.
├── .editorconfig
├── .gitignore
├── PROJECT_SPEC.md
├── README.md
├── vercel.json
├── frontend/
│   ├── index.html
│   ├── styles.css
│   ├── app.js
│   ├── favicon.svg
│   └── data/
│       └── community.js
└── tests/
    └── smoke.test.mjs
```

---

## 11. File-by-File Implementation Contracts

### `.editorconfig`
- `root = true`, UTF-8, `lf`, final newline, trim trailing whitespace, 2-space indent for `.html`, `.css`, `.js`, `.mjs`, `.json`, `.md`.

### `.gitignore`
- Ignore `.DS_Store`, `.vercel`, `node_modules/`, `*.log`.

### `frontend/favicon.svg`
- Original geometric SVG (`viewBox="0 0 32 32"`) using `#7F52FF` and `#111318` (for example, a crisp angular ribbon/chevron). Do **not** trace or copy official Kotlin or JetBrains trademarked logos.

### `frontend/data/community.js`
Must export these exact named constants:

```js
export const community = {
  name: "Kotlin User Group Satara",
  shortName: "KUG Satara",
  city: "Satara",
  region: "Maharashtra",
  country: "India",
  tagline: "Practical Kotlin meetups for students and working developers in Satara.",
  independentNotice:
    "Independent local developer group. Not affiliated with, endorsed by, or officially listed by JetBrains unless explicitly stated."
};

export const links = {
  join: "",
  submitTalk: "",
  hostVenue: "",
  codeOfConduct: "",
  github: "",
  email: ""
};

export const nextMeetup = {
  status: "tba", // "tba" | "scheduled"
  title: "Inaugural meetup — date TBA",
  dateIso: "",
  venue: "Satara (venue being finalized)",
  summary:
    "Planned starter agenda: why Kotlin beyond syntax, a small Compose or Ktor walkthrough, and open Q&A.",
  rsvpUrl: ""
};

export const organizers = [
  {
    name: "Yash Gogawale",
    role: "Organizer",
    bio: "Coordinating Satara's first Kotlin sessions, speaker slots, and beginner-friendly code reviews.",
    url: ""
  }
];

export const faq = [
  {
    question: "Does it cost anything to attend?",
    answer: "No. Meetups are free and community-run."
  },
  {
    question: "Do I need production Kotlin experience?",
    answer:
      "No. Knowing basic programming in Java, Python, C++, or JavaScript is enough to follow along."
  },
  {
    question: "Is this only for Android developers?",
    answer:
      "No. Sessions also cover backend services (Ktor, Spring), Kotlin Multiplatform, coroutines, and testing."
  },
  {
    question: "Is KUG Satara an official JetBrains group?",
    answer:
      "Not yet. Treat this page as an independent local group until an official directory listing is approved and linked."
  }
];
```

### `frontend/app.js`
- Export `sanitizeUrl(raw)` so `tests/smoke.test.mjs` can import and test it directly.
- Allowed schemes: `https:` and `mailto:` only. Reject `http:`, `javascript:`, `data:`, `vbscript:`, relative paths, and malformed strings by returning `""`.
- Guard DOM startup (`if (typeof document !== "undefined")`) so importing `app.js` in Node tests never throws.
- Link behavior:
  - Valid `https:`: set `href`, `target="_blank"`, `rel="noopener noreferrer"`, remove `aria-disabled`.
  - Valid `mailto:`: set `href`, remove `target`/`rel`/`aria-disabled`.
  - Empty/invalid: remove `href`, set `aria-disabled="true"`, `tabindex="-1"`, and append ` (soon)` once without duplicating on re-run.
- Mobile nav: toggle `hidden` or `data-open` state, update `aria-expanded`, close on `Escape` and when clicking a nav link.

### `vercel.json`
```json
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "outputDirectory": "frontend",
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        { "key": "X-Content-Type-Options", "value": "nosniff" },
        { "key": "Referrer-Policy", "value": "strict-origin-when-cross-origin" },
        { "key": "X-Frame-Options", "value": "DENY" }
      ]
    }
  ]
}
```

### `tests/smoke.test.mjs`
Use `node:test`, `node:assert/strict`, and `node:fs` to verify:
1. `frontend/index.html` has one `<h1>`, `<main`, `data-meetup`, `data-organizers`, `data-faq`, and loads `./app.js` as `type="module"`.
2. `community`, `links`, `nextMeetup`, `organizers`, and `faq` have valid shapes (`nextMeetup.status` in `["tba", "scheduled"]`, `organizers.length >= 1`, `faq.length >= 3`).
3. Every non-empty URL in `links`, `nextMeetup.rsvpUrl`, and `organizers[].url` passes `sanitizeUrl`.
4. `sanitizeUrl` accepts `https://example.com` and `mailto:test@example.com`, and rejects `javascript:alert(1)`, `data:text/html,x`, and `http://example.com`.
5. `frontend/app.js` does not contain `innerHTML`.

### `README.md`
Document: what the page is, how to edit `frontend/data/community.js`, local preview command, `node --test tests/smoke.test.mjs`, and Vercel deployment (`outputDirectory: "frontend"`, no build step).

---

## 12. Local Commands

```bash
# Preview locally
python3 -m http.server 4173 --directory frontend

# Run smoke tests (Node 20+)
node --test tests/smoke.test.mjs
```

---

## 13. Acceptance Criteria

1. Workspace matches Section 10 exactly.
2. `node --test tests/smoke.test.mjs` exits `0` with all assertions passing.
3. Zero console errors when served locally.
4. No fabricated sponsors, counts, past events, photos, or official-recognition claims.
5. Readable with JavaScript disabled and free of horizontal scroll at `375px`, `768px`, and `1440px`.

---

## 14. Assumptions & Open Decisions

- **Assumptions:** Organizer is Yash Gogawale; city is Satara, Maharashtra; hosting is GitHub + Vercel; invite, CFP, venue, CoC, repo, and email links start blank until confirmed.
- **Open before launch:** Confirm invite platform (Meetup vs. WhatsApp vs. Discord), whether a co-organizer should be added to `organizers[]`, and what contact email you want public.
