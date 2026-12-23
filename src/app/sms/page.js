import styles from "../page.module.css";
import {
  CONSENT_SCRIPT_TEXT,
  HOTLINE_DISPLAY,
  HOTLINE_TEL,
  NO_SHARING_STATEMENT,
  OPERATOR_NAME,
  PROGRAM_NAME,
  SAMPLE_CONFIRMATION,
  SMS_INTERIM_AVAILABILITY,
  STREAK_RULES,
  SUPPORT_EMAIL,
} from "@/lib/site-config";

export const metadata = {
  title: "Text confirmations — JOWCM",
  description:
    "Current availability and future consent details for JOWCM confirmation texts.",
};

export default function SmsPage() {
  return (
    <main className={styles.main}>
      <div
        className={styles.content}
        style={{ maxWidth: 640, margin: "0 auto", padding: "120px 20px 40px" }}
      >
        <h1>Optional text confirmations — JOWCM</h1>
        <p style={{ marginTop: 10 }}>Operated by {OPERATOR_NAME}.</p>

        <p style={{ marginTop: 20 }}>{SMS_INTERIM_AVAILABILITY}</p>
        <p>Existing STOP/START consent records remain preserved; no new confirmation text is requested or sent during this interim release. No new opt-in is collected while confirmations are disabled.</p>

        <h2 style={{ marginTop: 30 }}>Planned post-approval consent flow</h2>
        <p>
          After A2P approval and a separate activation, the automated Twilio
          Voice flow will play the following prompt after the caller connects
          and before the voicemail recording prompt. The disclosure plays
          uninterrupted, followed by the short keypad prompt:
        </p>
        <blockquote style={{ margin: "16px 0", paddingLeft: 16, borderLeft: "2px solid currentColor" }}>
          {CONSENT_SCRIPT_TEXT}
        </blockquote>
        <ul>
          <li>Pressing <strong>1</strong> is affirmative consent.</li>
          <li>Pressing any other key or remaining silent is declined consent.</li>
          <li>Either response still allows the caller to leave a voicemail.</li>
          <li>At most one confirmation text is sent per opted-in call.</li>
        </ul>
        <p>
          For an opted-in call, consent is recorded with the Twilio call SID,
          caller number, keypad response, timestamp, consent-script version,
          and exact script played. Consent applies to that call only.
        </p>
        <p>
          This is planned post-approval behavior only. {SMS_INTERIM_AVAILABILITY}
          SMS enrollment remains unavailable until A2P approval and a separate
          activation decision.
        </p>

        <h2 style={{ marginTop: 30 }}>How call streaks work</h2>
        <p>
          The streak in the text is your call streak. Streaks are tracked by
          phone number for every caller, whether or not you opt in to texts,
          and only when your number is visible (it is not if you block caller
          ID). You only receive your streak by text if you opted in.
        </p>
        <ul>
          {STREAK_RULES.map((rule) => (
            <li key={rule}>{rule}</li>
          ))}
        </ul>

        <h2 style={{ marginTop: 30 }}>SMS status</h2>
        <p>{SMS_INTERIM_AVAILABILITY}</p>

        <h2 style={{ marginTop: 30 }}>Opt out and help</h2>
        <p>
          Reply <strong>STOP</strong> to any text to opt out. Reply{" "}
          <strong>HELP</strong> for help, or email{" "}
          <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
        </p>
        <p>
          Reply <strong>START</strong> after STOP to resume handling for prior
          consent records; START does not create consent or sign anyone up. If
          confirmations are enabled in a future release, the system is limited
          to one confirmation text per opted-in call.
        </p>

        <h2 style={{ marginTop: 30 }}>Your information</h2>
        <p>{NO_SHARING_STATEMENT}</p>
        <p>
          See our <a href="/terms">Terms &amp; Conditions</a> and{" "}
          <a href="/privacy">Privacy Policy</a>.
        </p>

        <p style={{ marginTop: 40, fontSize: 12, opacity: 0.6 }}>
          Message and data rates may apply.
        </p>
      </div>
    </main>
  );
}
