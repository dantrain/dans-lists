# Dan's Lists

A daily task tracker with recurring schedules, streaks and push notifications, built with Next.js.

- `.env` connects to the Neon `dev` branch, a copy of production for local work, shared by every worktree. Changing its data is fine, but it holds real user data, so don't print row contents.
- Never touch the production database unless I ask, or use `.env.prod-backup.local`. Before writing to a database, check that the host in `.env` is the `dev` one. Always name the branch in `neonctl` commands, because they default to production.
- There are no migration files. `pnpm db:push` applies `src/server/db/schema.ts` to `dev` only. Production needs the same change applied separately, so remind me before I merge a schema change.
- The database hosts and the command for resetting `dev` are in `CLAUDE.local.md`.
- Don't call the `/api/cron/*` routes locally: `.env` has the live notification keys, so they can send real notifications.
- Run it with `pnpm dev` on port 3000. When running alongside other projects, use `NEXTAUTH_URL=http://localhost:3020 PORT=3020 pnpm dev`, though Google sign-in may only work on port 3000.
- There are no tests. Verify with `pnpm lint`, `pnpm typecheck` and `pnpm build`, then in the browser.
- Work out days and streaks in the user's saved time zone, not the server's.
- Builds use webpack (`next build --webpack`), because the plugin that generates the service worker needs it. The push notification handlers are in `worker/`.
- Merging to `main` deploys to production.
