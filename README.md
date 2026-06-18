# QuillTent SDK (monorepo)

Official JavaScript/TypeScript packages for [QuillTent](https://quilltent.com).


| Folder            | npm name            | What it is                                                  |
| ----------------- | ------------------- | ----------------------------------------------------------- |
| `packages/cli`    | `quilltent`         | CLI (`npx quilltent init`)                                  |
| `packages/core`   | `@quilltent/core`   | Framework-agnostic SDK (fetch content, forms, images, etc.) |
| `packages/nextjs` | `@quilltent/nextjs` | Next.js helpers                                             |
| `packages/astro`  | `@quilltent/astro`  | Astro helpers                                               |


GitHub repo: **[https://github.com/quilltent/quilltent-js](https://github.com/quilltent/quilltent-js)** (public). npm org scope: `@quilltent`.

---

## Collaboration (one package or multiple)

### 1. Join team & clone the repo

Ask the owner to add you as a collaborator. When added:

```powershell
git clone git@github.com:quilltent/quilltent-js.git
cd quilltent-js
```

### 2. Check Node & pnpm versions

This repo requires **Node ≥ 22.18** and **pnpm ≥ 11** (see root `package.json` → `engines.node` / `packageManager`).

**Check what you have:**

```powershell
node -v    # must be v22.18.0 or higher
pnpm -v    # must be 11.x or higher
```

**Install or update Node (pick one approach):**

- Download the current **22.x LTS** installer from [https://nodejs.org](https://nodejs.org), or
- If you use **nvm-windows**: `nvm install 22.18.0` then `nvm use 22.18.0`

**Install or update pnpm:**

Node ships with **Corepack**, which manages pnpm versions for this repo:

```powershell
corepack enable
corepack prepare pnpm@11.5.0 --activate
pnpm -v    # confirm 11.x
```

**NOTE: Use** `pnpm`**, not** `npm`**, for all commands in this repo.**

**First-time setup after clone:**

```powershell
pnpm install
pnpm build
```

### 3. Create a branch before you edit

Always work on a **feature branch**, not `main`. Create the branch **before** changing code:

```powershell
git switch main
git pull
git switch -c feat/short-description-of-change
```

See [Branch naming](#branch-naming) below for prefix rules.

Set your Git author for **this repo only** (use your own GitHub identity):

```powershell
git config user.name "YOUR-GITHUB-USERNAME"
git config user.email "YOUR-GITHUB-EMAIL"
```

### 4. Edit one or multiple packages

**Single package** — e.g. edit `packages/astro/src/...`, then:

```powershell
pnpm --filter @quilltent/astro typecheck
pnpm --filter @quilltent/astro build
```

**Useful filters for other packages:**

```powershell
pnpm --filter @quilltent/core build
pnpm --filter @quilltent/nextjs build
pnpm --filter quilltent build
```

**Multiple packages at once:**

```powershell
pnpm -r typecheck
pnpm build
```

### 5. Record an npm release with `pnpm changeset`

Run this **only if your code change should publish a new npm version**. Skip for docs-only edits (see table below).

```powershell
pnpm changeset
```

An interactive menu opens:

1. Arrow keys → select which package(s) changed.
2. Choose a version bump type (see [Changeset bump types](#changeset-bump-types)).
3. Type a short changelog note (see [Writing changeset notes & commit messages](#writing-changeset-notes--commit-messages)).

This creates a file in `.changeset/` — **commit it with your code** on the same branch.


| What you changed                     | Run `pnpm changeset`? | What happens after push + merge                                         |
| ------------------------------------ | --------------------- | ----------------------------------------------------------------------- |
| Code in a package (bug fix, feature) | **Yes**               | New npm version(s) after the owner merges the bot's Version Packages PR |
| `README.md`, comments, docs only     | **No**                | GitHub updates; **npm stays the same**                                  |


**Rule:** `pnpm changeset` = "I want a new npm version later". No changeset = "GitHub only, npm unchanged".

#### Changeset bump types

Semver rules — pick the **highest** level that applies if you changed multiple things:


| Type      | Version example   | When to use                                                                                  |
| --------- | ----------------- | -------------------------------------------------------------------------------------------- |
| **patch** | `0.0.1` → `0.0.2` | Bug fixes, internal refactors, dependency updates with no API change                         |
| **minor** | `0.0.1` → `0.1.0` | New exports, new optional props, new helpers — existing code still works                     |
| **major** | `0.0.1` → `1.0.0` | Breaking changes: removed/renamed exports, changed required arguments, changed return shapes |


When in doubt between patch and minor, ask the owner.

#### Writing changeset notes & commit messages

**Changeset note** (shown on npm changelog — write for users, not for git):

- One clear sentence in **past tense** or **imperative**.
- Say **what** changed and **why it matters**, not which file you touched.

Good: `Fixed batchGet returning undefined when the API returns an empty list`
Bad: `updated get-entity.ts`

**Commit message** (git history — use [Conventional Commits](https://www.conventionalcommits.org/)):

```
type(scope): short description
```


| Part    | Values                                                | Example      |
| ------- | ----------------------------------------------------- | ------------ |
| `type`  | `feat`, `fix`, `docs`, `chore`, `refactor`            | `fix`        |
| `scope` | package folder name: `core`, `nextjs`, `astro`, `cli` | `fix(astro)` |
| body    | optional extra detail                                 |              |


Examples:

```powershell
git commit -m "fix(core): handle empty batchGet response"
git commit -m "feat(nextjs): export DraftBanner from components entry"
git commit -m "docs(readme): add branch workflow for collaborators"
```

The changeset note and commit message can differ — the commit is for developers; the changeset note is for package consumers.

#### Branch naming

Use lowercase, hyphens between words, and a prefix that matches the work:


| Prefix   | Use for                                                          |
| -------- | ---------------------------------------------------------------- |
| `feat/`  | New feature or enhancement                                       |
| `fix/`   | Bug fix                                                          |
| `docs/`  | README, comments, docs only (usually no changeset)               |
| `chore/` | Tooling, CI, deps (changeset patch if it affects published code) |


Examples: `feat/astro-preview-routes`, `fix/core-batch-get`, `docs/readme-changeset-guide`

### 6. Commit and push

```powershell
git add .
git commit -m "fix(astro): describe what you fixed"
git push -u origin feat/short-description-of-change
```

Pushing does **not** open a PR by itself. On **github.com** → open a **Pull Request** from your branch into `main`.

### 7. Ask the owner to merge — then check npm

1. Owner **reviews and merges** your PR on GitHub.
2. If you included a **changeset**, the owner must also merge a second bot PR titled **"Version Packages"** — that step publishes to npm. Your PR alone is not enough.
3. After both are merged (if you used a changeset), check npm, e.g. [https://www.npmjs.com/package/@quilltent/nextjs](https://www.npmjs.com/package/@quilltent/nextjs) — the version should be higher.

---

## Current implementations (v0.0.1)

### 1. `quilltent` (CLI)

1. `npx quilltent init` — detects Next.js or Astro in the current project; upserts `.env.local` keys (never overwrites existing values); scaffolds Next.js App Router API routes (`revalidate`, `preview`, `exit-preview`) or prints Astro integration steps.
2. `npx quilltent pull` — stub for future schema → TypeScript type generation.
3. Built-in `help` and `--version`.

### 2. `@quilltent/core`

1. Typed `QuillTentSchema` and shared entity / collection / form types.
2. Config and env resolution (`resolveConfig`, `buildHeaders`, `QuillTentError`).
3. REST content fetchers: `getEntity`, `getSingleton`, `getCollectionItems`, `getCollectionItemBySlug`, `batchGet`.
4. `submitFormResponse` for form submissions.
5. Link helpers: `resolveLink`, `isExternalLink`.
6. Draft preview: `isPreview`, `parsePreviewNode`, `QT_PREVIEW_COOKIE`.
7. `buildImageAttributes` for responsive `<img>` props from QuillTent image objects.
8. Lexical rich-text utilities: `walkLexical`, `lexicalToPlainText`, `getTextFormatFlags`, node type guards.
9. Zero runtime dependencies; dual ESM + CJS output via tsdown.

### 3. `@quilltent/nextjs`

1. App Router fetchers with React `cache()` deduplication: `getSingleton`, `getCollectionItems`, `getCollectionItemBySlug`; raw re-exports of `getEntity` and `batchGet`.
2. Route factories: `createRevalidateRoute`, `createPreviewRoute`, `createExitPreviewRoute` (async draft mode / cookies).
3. Preview helpers: `isPreview`, `getPreviewNode`.
4. React components (`@quilltent/nextjs/components`): `QtImage`, `DraftBanner`.
5. Convenience re-exports of common `@quilltent/core` primitives.

### 4. `@quilltent/astro`

1. `quilltent()` Astro integration — injects `/api/quilltent/preview` and `/api/quilltent/exit-preview` routes (configurable `basePath`).
2. Preview helpers: `isPreview`, `getPreviewNode`.
3. Ship-ready Astro components: `QtImage.astro`, `DraftBanner.astro` (content fetching uses `@quilltent/core` directly in pages).

