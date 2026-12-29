# Audit 05: how we build Rhystic, and what carries over

Source: `detroitpro/rhystic` at `445e7f851` (2026-12-28). Rhystic is our reference for how a multi-app Magic product is organised, checked and shipped. Its closest relative here is Rhystic Table (`apps/edh`): Commander online with private rooms, a WebSocket API and hidden cards kept on the server. It has no rules engine; phase is almost entirely a rules engine. Blood Moon needs both halves.

## The shape

| Fact | Value |
| --- | --- |
| Apps | Play, Collect, Print, Table, www: 11 projects under `apps/`, 15 packages under `packages/` |
| TypeScript lines | about 529,000 without `apps/www`; largest `apps/play/api` at 123,958 |
| Rhystic Table only | API 6,004, web 7,926, phone 7,549, shared model 11,995 |
| Table's stack | Hono, `ws`, Drizzle on Postgres, Redis, React, Vite, Clerk, LiveKit, zod |
| Monorepo tool | Nx 24 over pnpm workspaces |
| CI | One pull request job: Nx affected `lint:check typecheck test build migrate:check` |
| Deploy | Affected images built on merge, pushed to our registry, streamed to the Droplet over SSH, health-checked by commit |

## What Nx does for us, and who does it in Blood

| Job | In Rhystic | In Blood Moon |
| --- | --- | --- |
| Run checks only for what changed | `nx affected` per project | `blood test` and `blood check`, per **function** (measured, [06](06-blood-hands-on.md)) |
| Cache results | Nx cache on the CI host | Blood's own cache; mount `BLOOD_CACHE_DIR` in CI |
| Products may not import each other | `@nx/enforce-module-boundaries` with `scope:` tags | `deps` in each `package.blood`; an undeclared use is a compile error |
| One version of each dependency | pnpm `catalog:` | `package.lock` and one toolchain pin per workspace |
| Keep I/O out of pure code | Review, tests | `caps: []` in the manifest; the compiler refuses |
| Decide which images to build | Nx `container` target | **Nothing yet** |
| Order non-code tasks (codegen, migrations, bundles) | Nx targets, Makefile, shell | **Nothing yet** |

The last two rows are the monorepo gap. The rest is built in.

## Rules worth carrying over

| Rhystic rule | Why it applies |
| --- | --- |
| The server holds every hidden card; clients get views (Table ADR 0003) | Same threat. Every new action needs a test that an opponent's view leaks nothing |
| Engines are pure: `apply` and `viewFor` take randomness as an argument (ADR 0009) | Blood can enforce this with `caps: []` and `needs`, instead of by review |
| Rooms are private and joined by link (ADR 0002) | Removes lobby lists, moderation and name filters from the first release |
| Card images come from our cache, untouched; phones never call Scryfall | Scryfall's terms apply to us too |
| Function limits: complexity 20, 150 lines, depth 4; touch it, fix it | `blood lint` has no complexity rule or custom rules, so this needs the linter gap filled |
| Suppressions need a written reason; suppression counts only fall | Same: needs ratchets and waivers |
| Migrations are applied to an empty database in CI | `sql.migrate` exists; the check is a normal test |
| `make check` stays under 10 minutes | Keep the same budget |
| One telemetry core, one design language | Later, if this ever becomes a product |

## What should not carry over

- **Clerk.** The blood.so directory lists no Blood client, and for research we want native accounts anyway. PostHog publishes [bloody-posthog](https://github.com/PostHog/bloody-posthog), and [blood-rtc](https://github.com/CapacityLove/blood-rtc) claims LiveKit signalling, so telemetry and voice are possible later. Neither was tested.
- **Redis for live rooms.** One task per game that owns its state does the job on a single host. Add shared state only if we ever run more than one server.
- **Ten shell scripts in `deploy/ci` plus a 423-line `deploy.sh`.** This is the glue a Blood task runner and `bpack` would replace.

## What Rhystic could get back

A finished rules engine with a small typed interface could one day warn about illegal plays in Rhystic Table, compiled to WASM and called from the React app. That is not a goal now. It is a reason to keep the engine free of any UI or server dependency.
