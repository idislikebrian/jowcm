// Single source of truth for compliance-critical copy.
//
// CONSENT_SCRIPT_TEXT must match, word for word, the script the hotline plays
// (jowcm-be: src/services/consent-script.ts, version voice-dtmf-v1) and the script
// submitted to Twilio. Change all three together.

// ---- Operator identity -------------------------------------------------------------------
// One name, used by every page, FAQ and footer. Twilio rejects campaigns whose website does not
// name the registered business (error 30907), so a missing or placeholder-looking value must
// never reach production. The legal name is an OWNER decision: this repo does not invent one.
//
//   production build (NODE_ENV=production and not a Vercel preview)  -> missing/invalid FAILS THE BUILD
//   Vercel preview / development                                      -> visible placeholder + noindex
export const OPERATOR_PLACEHOLDER = "[OPERATOR LEGAL NAME NOT SET]";

const PLACEHOLDER_PATTERN = /[<>\[\]{}]|\b(not set|placeholder|todo|tbd|changeme|your (company|name))\b/i;

/** Returns null if `raw` is an acceptable legal name, else a human-readable reason. */
export function operatorNameProblem(raw) {
  const v = typeof raw === "string" ? raw.trim() : "";
  if (!v) return "is not set";
  if (v.length < 2 || v.length > 120) return "must be between 2 and 120 characters";
  if (PLACEHOLDER_PATTERN.test(v)) return "looks like a placeholder";
  return null;
}

/**
 * Pure resolver (exported for tests). `env` is process.env-shaped.
 * @returns {{ name: string, isPlaceholder: boolean }}
 */
export function resolveOperator(env) {
  const raw = env.NEXT_PUBLIC_OPERATOR_LEGAL_NAME;
  const problem = operatorNameProblem(raw);
  if (!problem) return { name: raw.trim(), isPlaceholder: false };

  const strict = env.NODE_ENV === "production" && env.VERCEL_ENV !== "preview";
  if (strict) {
    throw new Error(
      `NEXT_PUBLIC_OPERATOR_LEGAL_NAME ${problem}. It must be the business name registered with Twilio; ` +
        "production builds refuse to continue without it. (Vercel preview builds show a placeholder instead.)"
    );
  }
  return { name: OPERATOR_PLACEHOLDER, isPlaceholder: true };
}

const operator = resolveOperator(process.env);
export const OPERATOR_NAME = operator.name;
export const OPERATOR_IS_PLACEHOLDER = operator.isPlaceholder;
export const PROGRAM_NAME = "Journaling Outdoors Would Cure Me (JOWCM)";
export const HOTLINE_DISPLAY = "(601) 688-7433";
export const HOTLINE_TEL = "+16016887433";
export const SUPPORT_EMAIL = "hello@brian-felix.com";
export const MAX_RECORDING_SECONDS = 60;

// Fixed dates. Update these only when the policy text itself changes.
export const POLICY_EFFECTIVE_DATE = "December 15, 2026";
export const SMS_INTERIM_AVAILABILITY =
  "Text confirmations are not available during this interim release. Voicemail remains fully available; no text is requested or sent.";
export const STREAMING_SCHEDULE = "Streaming schedule will be announced.";
export const SERVICE_PROVIDER_STATEMENT =
  "Twilio and Vercel are third-party service providers: Twilio handles telephone and text delivery, and Vercel hosts the website. PostgreSQL and AzuraCast are self-hosted software components operated by JOWCM, not third-party vendors. They process or store data only as needed to operate the service.";

export const CONSENT_SCRIPT_TEXT =
  "Thanks for calling Journaling Outdoors Would Cure Me. " +
  "Your voicemail may be played publicly on our live radio stream. " +
  "Optional text confirmation: J-O-W-C-M can send you one text message per call confirming your voicemail, with your voice number and streak. " +
  "Message and data rates may apply. " +
  "Reply STOP at any time to opt out, or HELP for help. " +
  "To receive the text, press 1 now. " +
  "To skip it, press 2 or just wait. " +
  "Either way, you can still leave your message after the tone.";

// Exact streak rules, mirroring the hotline's algorithm (jowcm-be src/services/user-streak.ts).
// Keep in sync with that file; do not paraphrase the thresholds.
export const STREAK_RULES = [
  "Your first call from a phone number starts a streak at 1.",
  "After that, your streak is measured from your last counted call.",
  "A call at least 24 hours, but less than 48 hours, after your last counted call adds 1 to your streak and becomes your new last counted call.",
  "A call less than 24 hours after your last counted call is still recorded as a voicemail, but it does not change your streak.",
  "If 48 hours or more have passed, your next call restarts your streak at 1.",
];

export const SAMPLE_CONFIRMATION =
  "JOWCM: Voice #123 received. Streak: 2. Msg&data rates may apply. Reply STOP to opt out, HELP for help.";

// Carrier-required statement about mobile opt-in data.
export const NO_SHARING_STATEMENT =
  "No mobile information will be shared with third parties or affiliates for marketing or promotional purposes. Text messaging originator opt-in data and consent will not be shared with any third parties.";
