# JOWCM Snap Vercel decommission plan

Status: **plan only**. No Vercel project, domain, environment variable, deployment, or GitHub integration was changed by this workstream.

## Projects inspected

### `jowcm`

- Vercel project ID: `prj_fNMSrYJIjLjhtQHV5dbWedFGGKN3`
- GitHub repository: `idislikebrian/jowcm`
- Root directory: repository root
- Framework: Next.js
- Production branch: `main`
- Node runtime: `24.x`
- Production aliases observed:
  - `jowcm.vercel.app`
  - `journalingoutdoorswouldcureme.live`
  - `www.journalingoutdoorswouldcureme.live`
  - `jowcm-idislikebrians-projects.vercel.app`
  - `jowcm-git-main-idislikebrians-projects.vercel.app`

### `jowcm-snap`

- Vercel project ID: `prj_ezYnENxo5mFvag5RpOFwk4mv9oVT`
- GitHub repository: `idislikebrian/jowcm`
- Root directory: `snap`
- Framework: Hono
- Production branch: `main`
- Node runtime: `24.x`
- Production aliases observed:
  - `jowcm-snap.vercel.app`
  - `snap.journalingoutdoorswouldcureme.live`
  - `jowcm-snap-idislikebrians-projects.vercel.app`
  - `jowcm-snap-git-main-idislikebrians-projects.vercel.app`

## Deployment triggers

Vercel deployment records show `githubDeployment: 1` for both projects from the shared GitHub repository and the same feature branch. The observed behavior is:

- Push to a non-production branch: preview deployment for `jowcm` and `jowcm-snap`.
- Push/merge to `main`: production deployment for both projects.
- `jowcm` builds from `/` as a Next.js project.
- `jowcm-snap` builds from `/snap` as a Hono project.

Therefore, publishing a branch that removes `snap/` while `jowcm-snap` remains connected will cause the Snap project to attempt a build from a missing root directory or missing package manifest. This must be prevented before the retirement branch is pushed.

## Environment variables

Names were inspected without reading values. `jowcm-snap` has:

- `SKIP_JFS_VERIFICATION` — development, preview, production
- `SNAP_PUBLIC_BASE_URL` — development, preview, production

The current Snap production base URL is the custom alias `https://snap.journalingoutdoorswouldcureme.live`. These variables must not be copied into `jowcm` or deleted until the owner selects the final decommission action.

The `jowcm` project separately contains active website configuration, including operator identity, public URL, version/image/splash configuration, Twilio phone configuration, and stream URL. The website's Farcaster-specific environment names observed read-only are `FARCASTER_HEADER`, `FARCASTER_PAYLOAD`, and `FARCASTER_SIGNATURE`; the retirement code no longer reads them. Removing those variables is a separate owner-approved environment mutation and is not part of this local workstream.

## Routing and dependencies

The Snap application was self-contained:

- Source: `snap/src/index.ts`
- Dependencies: Farcaster Snap/Hono packages and Snap-only TypeScript tooling
- Public route: `/` on the Snap project, returning the Farcaster Snap content type
- No frontend import, shared source module, shared route, or shared build dependency was found.

The retirement branch deletes `snap/` entirely. The main Next.js application retains only:

- `/`
- `/privacy`
- `/terms`
- `/sms`
- `/api/og/home`
- `/api/mock/prompt-blast`

The removed website routes are intentionally 404:

- `/.well-known/farcaster.json`
- `/api/miniapp/embed`
- `/api/miniapp/icon`

## Recommended decommission sequence

1. **Owner approval:** confirm the Snap service and `snap.journalingoutdoorswouldcureme.live` are no longer needed.
2. **Capture rollback metadata:** record the current Snap production deployment ID, aliases, environment-variable names/targets, and project ID. Do not export or expose values.
3. **Stop automatic Snap publication first:** pause or disconnect the `jowcm-snap` GitHub integration/project before pushing the retirement branch. Pausing is preferred to deletion because it is reversible.
4. **Keep the custom Snap domain unchanged during the pause:** do not alter DNS or aliases in this workstream. The paused project should remain available for rollback inspection until the owner approves final deletion.
5. **Publish only the standalone JOWCM branch to `jowcm`:** verify the main website Preview first, then merge/promote only under the separate production authorization.
6. **After the standalone website is accepted:** decide whether to delete the Snap project and remove its custom domain/variables as a separate owner-gated remote operation.
7. **If retained for archival rollback:** leave the paused Snap project and its environment configuration intact, but do not reconnect it to the retirement branch.

## Rollback sequence

Before final Snap deletion:

1. Reconnect or resume the recorded `jowcm-snap` project.
2. Check out the last known-good commit that still contains `snap/` (the prior accepted repository candidate).
3. Redeploy the Snap project from that commit, if required.
4. Confirm `jowcm-snap.vercel.app` and `snap.journalingoutdoorswouldcureme.live` return the expected Snap content type and response.
5. Do not restore Farcaster functionality to the standalone `jowcm` website unless a new product decision explicitly authorizes it.

If the retirement branch is found defective before production publication, rollback is simply to keep the current production deployment and do not merge the local branch. No remote rollback was performed here.
