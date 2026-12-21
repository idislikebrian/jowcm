# Dependency advisory disposition

Audit snapshot: 2026-12-21, after the isolated Next.js 16 migration, using `npm audit --omit=optional` with the committed lockfile. No forced or legacy peer-dependency resolution was used.

## Main frontend result

The migration reduced the main application from **30 findings (2 critical, 16 high, 12 moderate)** to **3 high, 0 critical, 0 moderate**.

Remaining main-application chain:

- Direct: `@farcaster/miniapp-sdk@0.4.0` — high
- Transitive: `@farcaster/quick-auth` — high
- Transitive: `zod` — high

The remaining Zod advisory is in the Mini App SDK dependency graph. It was not safe to override or force a resolution. It requires upstream package remediation or a separately reviewed SDK update.

## Separate Snap result

The independent `snap/` install and TypeScript build were run separately. Its audit reports **49 findings: 2 critical, 33 high, 13 moderate, 1 low**. The dominant sources are the independent Vercel CLI/toolchain graph, Hono/Snap packages, and transitive archive/process dependencies. These findings are not silently attributed to the main Next application and require a separate Snap dependency workstream.

## Migration changes

- Next.js `14.2.4` → `16.5.3`
- React / React DOM 18 → `19.3.1`
- React Three Fiber 8 → `9.8.2`
- Drei 9 → `10.7.9`
- Three `0.170.x` → `0.187.0`
- Framer Motion 12 → `15.0.3`
- Deprecated `@farcaster/frame-sdk` → `@farcaster/miniapp-sdk@0.4.0`
- ESLint 8 / Next 14 config → ESLint `9.39.5` / Next config `16.5.3`
- `next lint` → ESLint flat-config CLI

## Deferred work

1. Obtain an upstream-fixed Mini App SDK/Zod chain or perform a separately reviewed SDK replacement.
2. Assess and remediate the Snap dependency graph independently.
3. Do not use `npm audit fix --force`, `--legacy-peer-deps`, or broad unreviewed upgrades.

Official migration references:

- https://nextjs.org/docs/app/guides/upgrading/version-16
- https://nextjs.org/docs/app/guides/upgrading/version-15
- https://react.dev/blog/2024/04/25/react-19-upgrade-guide
