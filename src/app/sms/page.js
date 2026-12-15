import styles from "../page.module.css";
import {
  CONSENT_SCRIPT_TEXT,
  HOTLINE_DISPLAY,
  HOTLINE_TEL,
  NO_SHARING_STATEMENT,
  OPERATOR_NAME,
  PROGRAM_NAME,
  SAMPLE_CONFIRMATION,
  STREAK_RULES,
  SUPPORT_EMAIL,
} from "@/lib/site-config";

export const metadata = {
  title: "Text confirmations — JOWCM",
  description:
    "How to opt in to the optional JOWCM confirmation text when you call the hotline.",
};

export default function SmsPage() {
  return (
    <main className={styles.main}>
      <div
        className={styles.content}
        style={{ maxWidth: 640, margin: "0 auto", padding: "120px 20px 40px" }}
      >
        <h1>Optional text confirmations — JOWCM</h1>

        <p style={{ marginTop: 20 }}>
          {PROGRAM_NAME} is a voicemail hotline and live radio stream operated
          by {OPERATOR_NAME}. You call{" "}
          <a href={`tel:${HOTLINE_TEL}`}>{HOTLINE_DISPLAY}</a>, leave a
          voicemail, and it may be played publicly on the stream. Texting is
          optional and is never needed to leave a voicemail.
        </p>

        <h2 style={{ marginTop: 30 }}>How to opt in</h2>
        <ol>
          <li>
            Call <a href={`tel:${HOTLINE_TEL}`}>{HOTLINE_DISPLAY}</a>.
          </li>
          <li>
            An automated voice reads the message below. It is the same one
            every caller hears, at the start of every call.
          </li>
          <li>
            <strong>Press 1</strong> to receive one confirmation text for that
            call. Press 2, or do nothing, to skip it.
          </li>
          <li>Leave your voicemail after the tone, either way.</li>
        </ol>

        <p style={{ marginTop: 16 }}>
          <strong>What callers hear:</strong>
        </p>
        <blockquote style={{ margin: "8px 0", padding: "0 0 0 14px", borderLeft: "2px solid currentColor" }}>
          &ldquo;{CONSENT_SCRIPT_TEXT}&rdquo;
        </blockquote>
        <p style={{ fontSize: 14, opacity: 0.8 }}>
          We save a record of your choice for each call (the key you pressed,
          the time, the phone number, and the exact message you heard).
          Consent is per call: pressing 1 on one call does not sign you up for
          texts on later calls. Texting the hotline number does not sign you
          up for anything.
        </p>

        <h2 style={{ marginTop: 30 }}>What the text says</h2>
        <p>
          One confirmation message per call you opt in to, with your voice
          number and call streak:
        </p>
        <blockquote style={{ margin: "8px 0", padding: "0 0 0 14px", borderLeft: "2px solid currentColor" }}>
          {SAMPLE_CONFIRMATION}
        </blockquote>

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

        <h2 style={{ marginTop: 30 }}>Message frequency and cost</h2>
        <p>
          One text per call you opt in to. Message and data rates may apply,
          depending on your mobile plan. Consent to receive texts is not a
          condition of leaving a voicemail. Available to U.S. phone numbers.
        </p>

        <h2 style={{ marginTop: 30 }}>Opt out and help</h2>
        <p>
          Reply <strong>STOP</strong> to any text to opt out. Reply{" "}
          <strong>HELP</strong> for help, or email{" "}
          <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
        </p>
        <p>
          Reply <strong>START</strong> if you texted STOP and change your mind:
          it lifts the block we keep for your number. START does not sign you
          up for anything by itself. A confirmation text is only sent for a
          call where you press 1, so after START, call again and press 1 to
          receive a text.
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
