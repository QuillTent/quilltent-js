# QuillTent SDK (monorepo)

Official packages for [QuillTent](https://quilltent.com), the client-safe headless CMS built for developer-to-client handoff.

## Packages

| Package                                  | Description                                                                                                                    |
| ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| [`@quilltent/core`](./packages/core)     | Framework-agnostic SDK: `getEntity`, content fetchers, form submission, link/image/lexical helpers. Zero runtime dependencies. |
| [`@quilltent/nextjs`](./packages/nextjs) | Next.js (App Router) integration: cached fetchers, revalidate + preview route factories, `DraftBanner`, `QtImage`.             |
| [`@quilltent/astro`](./packages/astro)   | Astro integration: preview routes, `QtImage.astro`, `DraftBanner.astro`.                                                       |
| [`quilltent`](./packages/cli)            | CLI: `npx quilltent init` scaffolds env + routes for your framework.                                                           |

## Development

Requires Node.js >= 22.18 and pnpm 11+ (`corepack enable`).

```bash
pnpm install
pnpm build       # build all packages (tsdown -> ESM + CJS + d.ts)
pnpm typecheck
```

## Releasing

Independent versioning via [Changesets](https://github.com/changesets/changesets):

```bash
pnpm changeset          # record a change
pnpm changeset version  # apply version bumps + changelogs
pnpm release            # build + publish (CI does this with provenance)
```

See [`../npm-instructions.md`](../npm-instructions.md) for first-time account and publish setup.
