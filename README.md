# Kotlin User Group Satara (KUG Satara)

Static landing page for **Kotlin User Group Satara**, a free, developer-led community in Satara, Maharashtra, India.

Built with zero runtime dependencies, zero build step, semantic HTML baseline, CSS custom properties, and vanilla ES modules.

## Project Structure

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

## Updating Content & Meetups

All community metadata, links, upcoming meetup details, organizer profiles, and FAQ entries live in `frontend/data/community.js`.

- **Publish a meetup:** Change `nextMeetup.status` from `"tba"` to `"scheduled"`, fill in `title`, `dateIso`, `venue`, `summary`, and `rsvpUrl`.
- **Configure links:** Populate `links.join`, `links.submitTalk`, `links.hostVenue`, `links.codeOfConduct`, `links.github`, and `links.email` with `https:` or `mailto:` URLs. Empty links render an accessible disabled `(soon)` state automatically.

## Local Preview

```bash
python3 -m http.server 4173 --directory frontend
```

Then open `http://localhost:4173`.

## Running Tests

Requires Node.js 20+:

```bash
node --test tests/smoke.test.mjs
```

## Deployment (Vercel)

`vercel.json` sets `"outputDirectory": "frontend"` with no build step and no required environment variables. Connect the GitHub repository to Vercel and deploy from `main`.
