# AGENTS.md

Check all quality checks passing before stop.

```bash
vp run generate && vp check --fix
```

## Overview

- `app/`: React Router Frontend
  - Since we are using React Compiler, we don't need to write `useMemo`, `uesCallback`, `memo` by myself.
  - See `app/app.css` for TailwindCSS setup.
  - Using Base UI as a headless component library. See base-ui skill for details.
  - Use tailwindcss skill for TailwindCSS v4 advanced features.
- `shared/`: Better Auth, Drizzle ORM
  - Use better-auth MCP to access knowledge about Better Auth.
- `server/`: Hono API Server

### Connecting React Router and Hono

Hono is serving the React Router app by using `createRequestHandler` from `react-router`. See `server/app.ts` for details.

We passing values from Hono to React Router loader/actions via React Router's context. See `app/context.server.ts` and `server/app.ts` for details.

## Preferences

### Vitest

- Use `assert` for premise, `expect` for purpose.
- Use `test.extend` for lifecycle.
  - `onCleanup` is useful.
- Use table tests if suitable.
- Use `https://github.com/privatenumber/fs-fixture/tree/master/skills/fs-fixture` for tests needs file setup.
- Use `.node.test.{ts,tsx}` for node runtime tests like testing logic, and use `.browser.test.{ts,tsx}` for browser runtime tests like testing React components.
