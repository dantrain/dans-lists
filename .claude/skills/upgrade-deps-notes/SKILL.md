---
name: upgrade-deps-notes
description: Notes specific to dans-lists for the upgrade-deps skill. Load together with upgrade-deps when upgrading dependencies here, not on its own.
user-invocable: false
---

# dans-lists upgrade notes

The general process is in the `upgrade-deps` skill. These are the extra steps for this repo.

- The app uses the hosted `dev` database (see `CLAUDE.md`). Before starting it, check the host in the worktree's `.env`.
- Sessions are stored in the database, so signed-in pages can't be reached by stubbing API responses. Check the sign-in page, and list the main signed-in flows for me to test: ticking items off, reordering, shuffle and the notification toggle.
- Use port 3020 for your own checks, but give me a test command that runs on port 3000, so that I can sign in with Google.
- Vercel previews may use the production database, so only check that the preview built. Don't open it or test on it.
- After upgrading `next` or `@ducanh2912/next-pwa`, check that `pnpm build` still generates `public/sw.js`, and that it imports a `public/worker-*.js` file containing the push handlers from `worker/index.ts`. Lint and typecheck won't catch it if it doesn't.
- Upgrade `drizzle-orm`, `drizzle-kit` and `@auth/drizzle-adapter` together. Don't push the schema as part of an upgrade.
