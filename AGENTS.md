# AGENTS.md — SMILE in Action

## Project Mission

**SMILE in Action** (`Seven Families. One Community.`) helps SMILE Camp students (Grade 6 through high school) remember camp lessons, choose practical school actions, build a quick personal goal, and reflect in their physical SMILE journals.

## Non-Negotiable Invariants

1. **Public Repo Privacy:** Never commit, stage, or copy confidential reference materials (`Smile Files/`, student rosters, facilitation packages, itineraries, or unapproved photos). Keep `.gitignore` protections intact.
2. **No Data Collection:** Never add student accounts, login flows, databases, analytics, tracking cookies, or persistent client storage (`localStorage`/`sessionStorage`) that could leave student text on shared school Chromebooks.
3. **Lightweight Static Architecture:** Keep the site vanilla HTML, CSS, and JavaScript with relative asset paths and GitHub Pages compatibility (`.nojekyll`). Do not add frameworks or build steps without explicit approval.
4. **Progressive Enhancement:** Core educational content (all 8 lesson cards, activities, agreements, reflection prompts, monthly themes, and reunion info) must remain readable if JavaScript is disabled.
5. **Authentic Content Only:** Ground every lesson card in documented SMILE Camp activities. Never invent unconfirmed reunion dates/locations or unapproved partner URLs.
6. **Audience & Tone:** Write for Grade 6+ without feeling childish to high schoolers — short sentences, encouraging tone, zero corporate or marketing copy, and zero extra teacher administration.
7. **Accessibility:** Target WCAG 2.2 AA (semantic landmarks, sequential headings, `48px` primary touch targets, visible `:focus-visible` outlines, screen-reader live regions, and `prefers-reduced-motion` support).
8. **Browser Support:** Target modern school Chromebooks, iOS Safari, and Android Chrome. Progressive enhancements (such as `::details-content` transitions) must degrade gracefully with zero polyfill bloat.

## Verification Checklist

Before proposing a merge or release:

- Confirm `git status` shows no confidential files or untracked reference documents.
- Test in a local static server across `320px`, `390px`, tablet (`768px`), and desktop (`1440px`) viewports with zero horizontal overflow and zero console errors.
- Verify lesson card selection → goal builder auto-fill, quick-action chips, custom time input, copy, print preview, reset, random challenge selector, and `<details>` disclosures.
- Verify keyboard-only navigation (`Tab`, `Shift+Tab`, `Enter`, `Space`) and visible focus rings.
- Do not push, merge, or deploy without explicit user authorization.
