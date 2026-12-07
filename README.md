# SMILE in Action

**Seven Families. One Community.**  
*Building Community Through Unity.*

SMILE in Action is a lightweight, mobile-first static website that helps elementary and secondary students (Grade 6+) bring the leadership, inclusion, trust, and community-building lessons of SMILE Camp back to their schools.

## Guiding Philosophy

- **SMILE Camp** is where students experience community.
- **SMILE in Action** is where students practise community.
- **The SMILE Reunion** is where students reconnect and reflect on community.

Core student journey: **Remember → Explore → Act → Reflect**.

## Privacy & Student Safety

Because the primary audience includes minors on personal and shared school devices:

- **No accounts, logins, databases, or backend.**
- **No personal information collection, analytics, or tracking cookies.**
- **No browser storage (`localStorage`, `sessionStorage`, or cookies)** — goal inputs stay temporary in memory and clear on reload or via **Start fresh**.
- **No confidential camp documents** (rosters, internal facilitation packages, itineraries, or unapproved photos) are stored in this public repository.

## Project Structure

- `index.html` — Semantic HTML5 page with full content available even if JavaScript is disabled.
- `styles.css` — Mobile-first responsive stylesheet, WCAG 2.2 AA contrast & focus styling, reduced-motion support, and print-friendly goal card layout.
- `script.js` — Lightweight vanilla JavaScript powering lesson-to-goal auto-fill, quick-action chips, random challenge selection, copy, print, and reset.
- `.gitignore` — Excludes `Smile Files/`, `.docx`, `.pdf`, `.xlsx`, and OS/editor files to prevent accidental commits of confidential materials.
- `.nojekyll` — Ensures clean static file serving on GitHub Pages.
- `AGENTS.md` — Repository conventions, privacy invariants, and verification guidance.

## Local Preview

Run any static HTTP server from the repository root:

```powershell
python -m http.server 8080
```

Then open `http://localhost:8080` in your browser.

## How to Update Content

All educational content lives directly in `index.html` (and `script.js` reads the lesson cards automatically from the DOM — there is no duplicated data array to keep in sync):

1. **Lessons & Activities:** Edit or add `<article class="lesson" data-lesson="...">` cards inside `#lesson-grid` in `index.html`, and add matching `<option>` entries in `#lesson-select`.
2. **May Reunion Details:** Update the `#reunion-heading` section in `index.html` once dates and location are confirmed.
3. **Community Partner Links:** Update the `#partners-heading` section in `index.html` once official URLs for **Goal Quest** and **DPA Dance** are approved.
4. **Footer Attribution:** Update the `<footer>` text once organizational attribution is finalized.

## Hosting (GitHub Pages)

This site uses relative asset paths (`styles.css`, `script.js`), zero build tools, and `.nojekyll`. When authorized for publication, enable GitHub Pages from the `main` branch root (`/`).
