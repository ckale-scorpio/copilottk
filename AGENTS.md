## Commands

### Development
```bash
pnpm dev        # Start the dev server (Turbopack) at http://localhost:3000
pnpm build      # Production build — also runs TypeScript type-checking
pnpm start      # Serve the production build locally
```

### Linting
```bash
pnpm lint       # Run ESLint (flat config, eslint-config-next core-web-vitals + typescript rules)
```

### Dependencies
```bash
pnpm install        # Install all dependencies
pnpm add <pkg>      # Add a new dependency (handles peer dep conflicts automatically)
```

## Key facts for agents

- **Bundler**: Turbopack (Next.js 16 default) — no webpack config needed
- **Router**: App Router (`app/` directory). There is no `pages/` directory.
- **CSS**: Tailwind CSS 4 via `@tailwindcss/postcss`. Global styles in `app/globals.css`.
- **CopilotKit**: provider in `app/providers.tsx` (client component), wraps the whole app via `app/layout.tsx`
- **API key**: `NEXT_PUBLIC_COPILOT_CLOUD_PUBLIC_API_KEY` in `.env.local` (Copilot Cloud, no self-hosted runtime)
- **TypeScript**: strict mode, `moduleResolution: bundler`, path alias `@/*` → project root
