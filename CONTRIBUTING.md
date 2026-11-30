# Contributing to Waffle UI Registry

Thank you for considering contributing to **Waffle UI Registry** (`waffleui.tech`)!

## Before You Open a Pull Request

1. Ensure TypeScript compiles cleanly (`pnpm typecheck` / `npx tsc --noEmit`).
2. Verify the production build succeeds (`pnpm build`).
3. Ensure every registry JSON in `r/<slug>.json` conforms to the shadcn registry item schema (`https://ui.shadcn.com/schema/registry-item.json`).
4. Respect `prefers-reduced-motion` on all animated components and micro-interactions.
5. Include creator attribution in `sourceAttribution.ts` / `Imprint` when adapting open-source primitives.

## Adding or Removing Components

Run `node scripts/sync_registry.mjs` in the main Waffle UI repo to regenerate `public/r/*.json` and sync `waffle-registry`.
