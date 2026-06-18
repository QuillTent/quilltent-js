# quilltent (CLI)

Official command-line tool for [QuillTent](https://quilltent.com), the client-safe headless CMS.

> Early development (v0.x).

## Usage

No install needed:

```bash
npx quilltent init
```

`init` detects your framework (Next.js or Astro), adds the required environment
variables to `.env.local` (without overwriting anything), and scaffolds the
integration route files. It is safe to re-run.

## Commands

| Command          | Description                                              |
| ---------------- | -------------------------------------------------------- |
| `quilltent init` | Scaffold env vars + framework integration files          |
| `quilltent pull` | Generate TypeScript types from your schema (coming soon) |
| `quilltent help` | Show help                                                |

## License

MIT
