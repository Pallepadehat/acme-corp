# Agent guide

How to work in this repo. The [README](README.md) explains what each part does.

## Skills

Project skills live in `.agents/skills/` (linked into `.claude/skills/`), pinned in
`skills-lock.json`. Load the matching skill before you start on that area:

| Skill | Load it when you |
|---|---|
| `shadcn` | add, change or style UI components, or touch `components.json` |
| `ui-sdk` | use or build on `@ui-sdk/*` primitives (behind every component in `packages/ui`) |
| `better-auth-best-practices` | change `apps/api/src/auth.ts` or `apps/web/src/lib/auth-client.ts` |
| `better-auth-security-best-practices` | touch sessions, cookies, rate limits or trusted origins |
| `email-and-password-best-practices` | change sign-up, sign-in, verification or password reset |
| `create-auth` | add a new sign-in method, provider or auth page |
| `organization-best-practices` | add organizations, teams, roles or invitations |
| `two-factor-authentication-best-practices` | add 2FA or one-time codes |

Restore them with `bunx skills install`, update them with `bunx skills update`.
Do not edit skill files by hand: updates overwrite them.

## UI

- Components live in `packages/ui` and are imported as `@acme-corp/ui/components/<name>`.
  Add one with `cd packages/ui && bunx --bun shadcn@latest add <name>`.
- The base is **UI SDK** (`--base ui-sdk`): use `render={<Button />}`, not `asChild`.
  Popups render in place: no portals, providers or `z-50`.
- Icons come from Hugeicons: `<HugeiconsIcon icon={SomeIcon} strokeWidth={2} />`.
  Never `lucide-react`.
- Theme tokens and fonts are in `packages/ui/src/styles/globals.css`. Keep
  `@layer ui-sdk;` as its first line. Use semantic colors (`bg-primary`,
  `text-muted-foreground`), never raw ones.

## Code

- Bun, TypeScript (strict, `exactOptionalPropertyTypes`), Biome. Relative imports
  name the real file: `./todo-list.tsx`.
- Shared request and response shapes go in `packages/contract`. API handlers start
  with `requireUser()` and scope every query by `userId`.
- Keep Zod and the auth client out of the first bundle: check `bun run build`
  output when you add a dependency to the web app.

## Before you finish

Run `bun run check` (lint, typecheck, test, build, unused code). Run
`bun run test:e2e` when you change a page or a flow.
