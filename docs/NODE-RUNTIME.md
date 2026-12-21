# Node runtime on Vercel

## Observed failure
Preview deployment for the SMS-compliance PR failed at clone time, before `npm install`, with:
`Found invalid or discontinued Node.js Version: "20.x". Please set Node.js Version to 26.x in your Project Settings to use Node.js 26.`
The repository had no `engines`, `.nvmrc`, `.node-version` or `vercel.json`, so the version came from the Vercel **project setting** (20.x).
This is independent of the compliance changes: any deployment of this project on 20.x is affected.

## What this repo now declares
- `package.json` → `"engines": { "node": "24.x" }`, and `.node-version` → `24`.
- Per Vercel's documentation, `engines.node` in `package.json` takes precedence over the project setting.
  **Verified:** after this pin was pushed, the Vercel *preview* deployment for this branch built and passed (the `jowcm` check, which failed before),
  with the project setting untouched. The project setting itself is still 20.x; the owner may want to update it too
  (*Project Settings → Build and Deployment → Node.js Version*), an account configuration change this work deliberately did not make.
  Other branches without the pin (including `main`) are presumably still affected.

## Why 24.x
Active LTS, tested locally. Next 14.2.4 declares `node >=18.17.0`. Vercel also named 26.x; it was **not testable locally**
(no Node 26 installed here, and downloading a runtime binary was out of scope). Moving to 26.x later only means editing the two pin files.

## Compatibility evidence (local, this commit)
| Node | `next build` | `npm run verify:compliance` (39 tests) |
|---|---|---|
| 24.24.0 | pass | 38 pass, 1 conditional skip |
| 22.22.0 | pass | 38 pass, 1 conditional skip |
| 20.x | not re-run: it is the version Vercel rejects | – |

For a preview/draft verification (the policy date remains intentionally unset):
`export NEXT_PUBLIC_OPERATOR_LEGAL_NAME="Brian Felix" VERCEL_ENV=preview; npm run build && NEXT_PUBLIC_OPERATOR_LEGAL_NAME="Brian Felix" VERCEL_ENV=preview npm run verify:compliance`
For a production build, also provide the owner-selected `NEXT_PUBLIC_POLICY_EFFECTIVE_DATE`; production builds fail closed when either required value is absent or invalid.
(set `JOWCM_BE_PATH` to a backend checkout to also assert `compliance/contract.json` is byte-identical to the backend's).

## Operator name and builds
`NEXT_PUBLIC_OPERATOR_LEGAL_NAME` is **required** for production builds (they fail without it). Vercel *preview* builds render a clearly marked
placeholder and `noindex`. The approved legal operator identity is **Brian Felix** (Sole Proprietor; Twilio identity verified). Production configuration must use that exact value.
