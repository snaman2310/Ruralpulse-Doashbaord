# RuralPulse Reviewer Dashboard

Separate reviewer web app + sync API for RuralPulse contributor submissions.

## What this includes
- **Reviewer dashboard** (responsive desktop/mobile) with a Slate + indigo admin theme, sidebar navigation and a bottom tab bar on phones.
- **Pages**
  - **Dashboard** — KPI cards (pending, overdue, approved, rejected, flagged), filter chips, search, and the review queue. Pending items older than the overdue threshold (3 days by default) are highlighted, badged, and sorted to the top.
  - **History** — every review you have taken, from the server-backed decision log. Filter by year, month, or an exact date, then narrow by decision (approved / rejected / flagged) or free-text search. Quick chips cover last 7 / 30 / 90 days, this month, this year and all time. Includes an earnings card (total earned, withdrawn and available balance), summary stats, CSV export and pagination.
  - **Checklist** — the help checklist: eight detailed quality checks with "look for / reject if" criteria and real good-vs-bad example photos. Reference only; nothing here needs ticking, and it is reachable from any submission while reviewing.
  - **Settings** — API base URL, live updates, dark theme, compact rows, default filter, overdue threshold.
  - **Profile** — reviewer identity, contact details, base station, expertise, earnings, bank details and review performance. Available balance can be transferred to the registered bank account; transfers arrive within 24 hours.
- **Base-station check** — every submission lists its declared village/ward. If the photo GPS falls outside that base station (5 km radius, configurable in `app.js`), the queue row, drawer and approve modal warn the reviewer, and approving an outside-base photo requires a written justification. The same check runs when an already-reviewed item is reopened from history.
- **Review workspace** — opening a submission slides in a two-column workspace: the photo sits centered in a framed rectangle (click to zoom into a centered lightbox), with submission details, photo-audit info and decision history alongside. Contributor identity and payout details are intentionally hidden. An inline **Open help checklist** card points at the quality standards while you judge a photo — you do not need to tick every box to review.
- **Live sync API** (`server.js`) so contributor submissions appear for reviewers and reviewer decisions sync back to contributors.
- **Review actions**
  - **Approve**: marks submission approved and adds it to the public asset dataset. Reviewers earn **₹5 per approved review**, tracked in the earnings wallet.
  - **Reject**: requires a rejection reason (+ optional note) sent back to the contributor.
  - **Flag**: requires a flag reason (+ optional note) and **automatically transfers** the case to **3 other reviewers**.

## Run locally
1. Install Node.js 18+.
2. In this folder run:
   ```bash
   npm start
   ```
3. Open the reviewer dashboard: `http://localhost:8787`
4. Open the contributor app (`RuralPulse/index.html`) in a browser and set its API base to the same server (default is `http://localhost:8787` in the updated app). Submit a photo while online to see it appear live in the reviewer queue.

### Demo data
The demo uses 100 field-review cases, five reporting styles per case, and 15 shared photos from the supplied checklist. Titles, locations, review outcomes and dates are fictional demo records. Each of the five bundled reviewer accounts receives 200 historical decisions and 10 assigned pending submissions, in addition to existing reviews.

    npm run seed             # load the demo once and preserve existing submissions
    npm run seed -- --mapping # export the current demo rows to data/demo-submission-mapping.csv
    npm run seed -- --force   # reset the generated field demo rows only

The Excel mapping in data/Demo submission mapping.xlsx captures the initial seed. Re-export the CSV after reviewers make decisions to get an updated mapping.

## Project layout
- `server.js` — Node HTTP API + SSE live updates + reviewer wallet endpoints + static file serving
- `seed-demo.js` — demo workload generator (`npm run seed`)
- `public/` — reviewer dashboard frontend (separate deployable UI)
  - `index.html` — app shell and pages
  - `styles.css` — design tokens + component styles (slate/indigo light + dark)
  - `app.js` — queue, filters, drawer, decisions, checklist, history, earnings, settings, profile
  - `photos.js` — offline photo renderer used for demo thumbnails
  - `checklist/` — supplied good/bad example photos for the help checklist
  - `josh_talks_logo_clean.png` — cropped transparent logo used in the sidebar, top bar and login
- `Images for Josh/` — original supplied checklist image set
- `data/db.json` — local JSON persistence for demo/submissions/decision log/reviewer wallets

## Notes
- This is a demo/prototype backend (file-based storage, no auth hardening). For production, replace JSON storage with a database, add authentication/authorization, and host behind HTTPS.
- CORS is enabled for local cross-origin use so `RuralPulse` and the reviewer dashboard can run on different URLs/ports.