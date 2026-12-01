# Architecture Standards

## 1. Core Principles
- Keep modules small, focused, and easy to read on mobile screens.
- Separate state/data management (`storage.js`, `state.js`) from DOM rendering (`ui.js`, `app.js`).
- Avoid heavy frameworks for simple utilities; prefer clean ES modules until complexity justifies a build tool.

## 2. State & Persistence
- Store local user data in `localStorage` or `IndexedDB` under a versioned namespace key (e.g., `app_name_v1`).
- Always wrap storage reads/writes in `try/catch` to handle quota or private-mode errors gracefully.
- Design data schemas with future API sync in mind (use unique IDs and ISO timestamps).

## 3. PWA & Mobile UX
- Mobile-first layout (`max-width: 640px`, touch targets at least `44x44px`).
- Respect device safe areas (`env(safe-area-inset-*)`).
- Ensure full offline usability for core features via Service Worker caching.
