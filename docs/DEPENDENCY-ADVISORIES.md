# Dependency advisory disposition

Audit snapshot: 2026-12-21, using the committed lockfile and `npm audit --omit=optional`. No dependency upgrades were applied.

## Findings

The audit reports 30 vulnerable package nodes: 12 moderate, 16 high, and 2 critical.

Direct declared dependencies implicated by the audit:

- **Production:** `next@14.2.4` (critical; audit's minimum non-major fix is `14.2.35`), `@farcaster/frame-sdk@^0.0.28` (high; audit proposes `0.2.1`, a major/API change), and `@react-three/drei@^9.117.3` (moderate; update within the Drei 9.x line after compatibility testing).
- **Development only:** `eslint@^8` (moderate) and `eslint-config-next@14.2.4` (high; the audit's proposed `16.5.3` is a major toolchain change).

The remaining findings are transitive. Production-reachable examples include `postcss`, `nanoid`, `picomatch`, `source-map-js`, `uuid`, `zod`, `@farcaster/frame-core`, and related graph packages. Development/build-only findings include `glob`, `cross-spawn`, `minimatch`, `flatted`, `js-yaml`, `@typescript-eslint/*`, `file-entry-cache`, `flat-cache`, and related ESLint graph packages. Exact reachability should be rechecked after each lockfile change with `npm audit --omit=optional` and `npm ls`.

## Minimum compatible remediation path

1. Create a separate dependency-upgrade workstream; do not combine it with the SMS/public-policy remediation.
2. First update `next` to the latest supported 14.2.x security release (audit identified `14.2.35` as the minimum non-major fix), then retest build, compliance, routes, and Vercel preview behavior.
3. Update `@react-three/drei` within the compatible 9.x line and retest the three.js scene/pages.
4. Evaluate `@farcaster/frame-sdk` to `0.2.1` only with an explicit API migration review; this is a breaking major upgrade from the declared 0.x range and can affect Snap/frame initialization.
5. Update the ESLint toolchain separately (`eslint-config-next` and `eslint`) because the audit's proposed versions are major changes; lint is currently not an executable release gate because the repository has no non-interactive ESLint configuration.
6. Re-run production/preview builds, compliance, unit tests, Snap checks, audit, and a manual dependency diff review before considering the blocker cleared.

`npm audit fix --force` was not run as a mutation and is not an acceptable release procedure here: its proposed major upgrades carry regression risk. Disposition: **documented release blocker**, not silently waived. The current release must not claim a clean frontend dependency graph.
