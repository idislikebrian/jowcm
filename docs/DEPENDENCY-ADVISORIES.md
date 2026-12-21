# Dependency advisories

Audit snapshot: 2026-12-21, after the isolated Farcaster retirement workstream, using `npm audit --omit=optional` with the clean committed lockfile.

## Main frontend

The retired Mini App SDK dependency chain has been removed from the manifest and lockfile. The frontend no longer installs Farcaster packages.

The final clean install reports **0 vulnerabilities** from `npm audit --omit=optional`. No forced or legacy peer-dependency resolution was used.

## Snap decommission

The dedicated `snap/` application was removed after confirming that it had no shared imports, routes, runtime modules, or build dependencies required by the standalone frontend. The separate `jowcm-snap` Vercel project must be disconnected or paused before publishing this branch; otherwise a connected branch push may attempt to build a repository with the removed `snap/` project root.
