# Isolated Next.js 16 migration record

Branch: `feature/next16-migration`

Base: accepted frontend candidate `07bdb78c3ac1a9e7704d71b3fd61b83cefa4a138`

Target: Next.js `16.5.3` with React `19.3.1` / React DOM `19.3.1`.

## Compatibility decisions

Next.js official App Router upgrade guidance was used rather than peer ranges alone. React 19 was selected because the Next 15 guide identifies it as the required migration baseline. React Three Fiber 9 and Drei 10 were selected because their published compatibility requires React 19. Farcaster's deprecated frame SDK was replaced with `@farcaster/miniapp-sdk` and its renamed Mini App events/actions.

## Verification

- Clean `npm install`: passed without `--force` or `--legacy-peer-deps`.
- ESLint 9 flat config: passed with four existing image-related warnings and zero errors.
- Next production build: passed with Turbopack.
- Compliance: 39/39 passed with `JOWCM_BE_PATH` set to the accepted backend worktree.
- Contract identity: byte-identical.
- Public routes `/`, `/privacy`, `/terms`, `/sms`, and `/.well-known/farcaster.json`: HTTP 200 locally.
- OG route `/api/og/home`: HTTP 200 locally after replacing a Next 16-blocked self-fetch with inline SVG.
- Browser smoke: homepage and `/sms` rendered with the voice-first/SMS-off copy.
- Snap `npm ci`: completed; Snap TypeScript build passed.
- Production fail-closed operator/date checks: passed.

## Known warnings / deferred issues

- Next reports the existing Edge Runtime deprecation for the OG route.
- Four existing image lint warnings remain; no lint errors remain.
- Main audit: 3 high findings remain in the Mini App SDK → quick-auth → Zod chain.
- Separate Snap audit: 49 findings; it is not folded into the main app's audit and needs independent remediation.
