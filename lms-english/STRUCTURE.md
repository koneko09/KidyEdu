// README file to explain the project structure

# LMS English - Project Structure

## 📁 Folder Organization

```
src/
├── components/       # Reusable UI components
├── layouts/          # Layout components (MainLayout, etc.)
├── pages/            # Page components (routed pages)
├── routes/           # Route configuration
├── services/         # API services and external integrations
# Project structure & recommendations

This file documents the recommended, cleaner structure for the React + Vite app and a few actionable notes I applied.

Recommended src layout:

```

src/
├── api/ # single place for API clients & endpoints (moved/merged from lib/services + services)
├── assets/ # static images/fonts
├── components/ # small, reusable UI components
├── contexts/ # React Context providers
├── hooks/ # custom hooks
├── layouts/ # layout wrappers (main, admin, user)
├── pages/ # route pages
├── routes/ # router setup
├── services/ # high-level domain services (use api client)
├── store/ # global stores (zustand/mobx/redux)
├── styles/ # non-Tailwind custom css and overrides
├── types/ # TypeScript types
└── utils/ # helper utilities

```

Key decisions made today:

- Consolidated HTTP logic: there should be a single axios client used by the app (`src/lib/api-client.ts`). I updated `src/services/api.ts` to use that client so we don't create multiple axios instances.
- Keep higher-level domain helpers (e.g., `authService`) under `src/services` or `src/api` and only call the shared client.
- Use `@/` import alias consistently (already configured in tsconfig).

Quick checklist to finish restructure safely:

- [ ] Move smaller service modules into a single `src/api` or `src/services` folder and delete duplicates.
- [ ] Rename `lib/` to `lib/` only for low-level utilities; keep services in `services/`.
- [ ] Update any CI/build scripts if paths change.

UI/layout notes (applied):

- Removed the global CSS centering (body) to allow full-width layouts.
- Updated layouts to use a `max-w-7xl mx-auto` container and `px-6` padding so pages are wide and look professional on large screens while remaining responsive.

How I can continue:

- Move/merge API modules into `src/api` and update imports (I can do this for you).
- Run the dev server and test pages visually.
- Apply final responsive spacing & typography tokens across pages for international UI standards.

If you want I can now:

- Move API files into `src/api` and update imports project-wide, or
- Run the dev server so you can review UI changes interactively.
```
