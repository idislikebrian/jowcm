# Isolated Next.js 16 migration record

Branch: `feature/next16-migration`

Base: accepted frontend candidate `07bdb78c3ac1a9e7704d71b3fd61b83cefa4a138`

Target: Next.js `16.5.3` with React `19.3.1` / React DOM `19.3.1`.

## Compatibility decisions

Next.js official App Router upgrade guidance was used rather than peer ranges alone. React 19 was selected because the Next 15 guide identifies it as the required migration baseline. React Three Fiber 9 and Drei 10 were selected because their published compatibility requires React 19.

The migration candidate originally included an optional platform integration. That integration was retired in the standalone web/telephone workstream; this document is retained as a historical record of the framework migration only.

## Verification

- Clean install: passed without `--force` or `--legacy-peer-deps`.
- ESLint 9 flat config: passed with existing image-related warnings and zero errors.
- Next production build: passed with Turbopack.
- Compliance and retirement checks: 42/42 passed with `JOWCM_BE_PATH` set to the accepted backend worktree.
- Contract identity: byte-identical.
- Public routes `/`, `/privacy`, `/terms`, and `/sms`: HTTP 200 locally.
- General-purpose OG route `/api/og/home`: HTTP 200 locally after replacing a Next 16-blocked self-fetch with inline SVG.
- Browser smoke: homepage and `/sms` rendered with the voice-first/SMS-off copy.
- Production fail-closed operator/date checks: passed.

## Known warnings / deferred issues

- Next reports the existing Edge Runtime deprecation for the OG route.
- Existing image lint warnings remain; no lint errors remain.
- Dependency findings from the retired integration are no longer part of the standalone frontend dependency graph.
