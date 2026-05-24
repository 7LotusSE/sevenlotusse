# AGENTS.md

This project is a TanStack Start marketing site for Seven Lotus Signature Escapes, a boutique luxury travel company.

## Architecture

- `src/routes/__root.tsx` defines the root document, metadata, and global stylesheet import.
- `src/routes/index.tsx` contains the full home page experience for `/`.
- `src/styles.css` contains global Tailwind setup and base document styles.
- `public/` contains static assets served directly by Vite and Netlify.
- `netlify.toml` contains the Netlify build and development configuration.

## Technologies

- React 19 with TypeScript
- TanStack Start and TanStack Router
- Tailwind CSS 4 utility classes
- Vite
- Lucide React for icons

## Coding Conventions

- Keep route components in `src/routes` and use `createFileRoute` for file-based routing.
- Prefer Tailwind utilities for page styling; reserve `src/styles.css` for global base rules.
- Use the existing warm luxury visual direction: ivory backgrounds, deep charcoal sections, muted gold accents, large travel imagery, and serif typography.
- Keep copy concise and polished for a high-end travel audience.
- Use real image assets or reliable remote image URLs for destination visuals.

## Non-Obvious Decisions

- The home page is intentionally self-contained because the site is a single-page marketing experience.
- The visible contact action uses a `mailto:` link as a lightweight consultation path until a production booking or contact workflow is provided.
