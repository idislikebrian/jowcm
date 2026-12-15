// Single source of truth for compliance-critical copy.
//
// CONSENT_SCRIPT_TEXT must match, word for word, the script the hotline plays
// (jowcm-be: src/services/consent-script.ts, version voice-dtmf-v1) and the script
// submitted to Twilio. Change all three together.

const operatorFromEnv = process.env.NEXT_PUBLIC_OPERATOR_LEGAL_NAME?.trim();

// Twilio rejects campaigns whose website does not name the registered business
// (error 30907). Never ship production without it.
if (!operatorFromEnv && process.env.VERCEL_ENV === "production") {
  throw new Error(
    "NEXT_PUBLIC_OPERATOR_LEGAL_NAME must be set for production builds: it is the business name registered with Twilio."
  );
}

export const OPERATOR_NAME = operatorFromEnv || "[OPERATOR LEGAL NAME NOT SET]";
export const PROGRAM_NAME = "Journaling Outdoors Would Cure Me (JOWCM)";
export const HOTLINE_DISPLAY = "(601) 688-7433";
export const HOTLINE_TEL = "+16016887433";
export const SUPPORT_EMAIL = "hello@brian-felix.com";
export const MAX_RECORDING_SECONDS = 60;

// Fixed dates. Update these only when the policy text itself changes.
export const POLICY_EFFECTIVE_DATE = "December 15, 2026";

export const CONSENT_SCRIPT_TEXT =
  "Thanks for calling Journaling Outdoors Would Cure Me. " +
  "Your voicemail may be played publicly on our live radio stream. " +
  "Optional text confirmation: J-O-W-C-M can send you one text message per call confirming your voicemail, with your voice number and streak. " +
  "Message and data rates may apply. " +
  "Reply STOP at any time to opt out, or HELP for help. " +
  "To receive the text, press 1 now. " +
  "To skip it, press 2 or just wait. " +
  "Either way, you can still leave your message after the tone.";

export const SAMPLE_CONFIRMATION =
  "JOWCM: Voice #123 received. Streak: 2. Call within 24h to keep it alive. Msg&data rates may apply. Reply STOP to opt out, HELP for help.";

// Carrier-required statement about mobile opt-in data.
export const NO_SHARING_STATEMENT =
  "No mobile information will be shared with third parties or affiliates for marketing or promotional purposes. Text messaging originator opt-in data and consent will not be shared with any third parties.";
