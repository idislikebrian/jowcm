# JOWCM Site

Frontend for the `Journaling Outdoors Would Cure Me` hotline project.

This repository provides a standalone web and telephone experience:

- homepage and interactive UI
- weekly prompt display logic
- dynamic Open Graph image generation
- voice-first voicemail CTA and archive-facing links
- local mock APIs for future product flows

Twilio logic has been removed from this repo and now lives in a separate backend project.

## Local Development

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Notes

### Weekly Prompt Logic

The homepage ticker, prompt modal, and OG image share the prompt source of truth in `src/utils/prompts.js`.

- `PROMPT_CYCLE` contains the rotating prompt list
- `getISOWeek()` computes the active ISO week
- `getPromptForWeek()` derives the prompt for a given week
- `getCurrentPrompt()` returns the current live prompt

### Dynamic Open Graph Image

The homepage uses the general-purpose social image route at `src/app/api/og/home/route.js`.

Useful local URLs:

- Home page: [http://localhost:3000](http://localhost:3000)
- OG image: [http://localhost:3000/api/og/home](http://localhost:3000/api/og/home)
- Week-specific OG image: [http://localhost:3000/api/og/home?week=14](http://localhost:3000/api/og/home?week=14)

The image is week-aware so social crawlers can refresh as the prompt rotates.

### Mock Prompt Blast API

For future prompt-broadcast work, this repo includes a local mock API that simulates a prompt blast without Twilio.

Routes:

- `POST /api/mock/prompt-blast`
- `GET /api/mock/prompt-blast`

The route validates basic input, simulates delivery to a small mock subscriber list, and returns a JSON summary. It does not send SMS, store data, or require external services.

## Build and Verification

```bash
npm run lint
npm run build
JOWCM_BE_PATH=/path/to/jowcm-be npm run verify:compliance
npm run test:config
```

`verify:compliance` compares `compliance/contract.json` with the backend's copy, so `JOWCM_BE_PATH` must point to a `jowcm-be` checkout on the branch being released.

## Deployment

The site is a standalone frontend. Before deploying:

- verify the homepage loads
- verify `/api/og/home` renders locally
- verify the metadata on the homepage points to the dynamic OG image
- verify the public privacy, terms, and text-confirmation (`/sms`) pages

## Environment Notes

Values from `.env.local` may configure the public URL, stream behavior, operator identity, and local preview behavior. Twilio credentials are not required in this repository.
