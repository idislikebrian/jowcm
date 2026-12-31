import styles from "../page.module.css";
import {
  CONSENT_SCRIPT_TEXT,
  HOTLINE_DISPLAY,
  HOTLINE_TEL,
  NO_SHARING_STATEMENT,
  OPERATOR_NAME,
  SAMPLE_CONFIRMATION,
  STREAK_RULES,
  SUPPORT_EMAIL,
} from "@/lib/site-config";

export const metadata = {
  title: "Text confirmations — JOWCM",
  description:
    "How JOWCM's optional text confirmations work, and how to opt out.",
};

export default function SmsPage() {
  return (
    <main className={styles.main}>
      <div
        className={styles.content}
        style={{ maxWidth: 640, margin: "0 auto", padding: "120px 20px 40px" }}
      >
        <h1>Optional text confirmations</h1>
        <p style={{ marginTop: 10 }}>Operated by {OPERATOR_NAME}.</p>

        <p style={{ marginTop: 20 }}>
          When you call the Journaling Outdoors Would Cure Me hotline at{" "}
          <a href={`tel:${HOTLINE_TEL}`}>{HOTLINE_DISPLAY}</a>, you can choose
          to get one text confirming your voicemail came through, with your
          voice number and your call streak. Texts are optional. You can always
          leave a voicemail without one.
        </p>

        <h2 style={{ marginTop: 30 }}>How you opt in</h2>
        <p>Before the recording tone, the hotline plays this message:</p>
        <blockquote style={{ margin: "16px 0", paddingLeft: 16, borderLeft: "2px solid currentColor" }}>
          {CONSENT_SCRIPT_TEXT}
        </blockquote>
        <ul>
          <li>
            Press <strong>1</strong> to get the text. That&apos;s your consent,
            and it covers that one call.
          </li>
          <li>
            Press <strong>2</strong>, any other key, or just wait, and no text
            is sent.
          </li>
          <li>Either way, you can still leave your voicemail.</li>
          <li>You get at most one text per call where you pressed 1.</li>
        </ul>
        <p>
          When you press 1, we record the call ID, your phone number, the key
          you pressed, the time, and the version and exact wording of the
          message you heard.
        </p>

        <h2 style={{ marginTop: 30 }}>What the text looks like</h2>
        <blockquote style={{ margin: "16px 0", paddingLeft: 16, borderLeft: "2px solid currentColor" }}>
          {SAMPLE_CONFIRMATION}
        </blockquote>
        <p>
          Message frequency: one text per call where you opt in. Message and
          data rates may apply. Carriers are not liable for delayed or
          undelivered messages.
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

        <h2 style={{ marginTop: 30 }}>Stop, help and restart</h2>
        <p>
          Reply <strong>STOP</strong> to any text and JOWCM won&apos;t text you
          again. Reply <strong>HELP</strong> for help, or email{" "}
          <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>. If you change
          your mind after STOP, reply <strong>START</strong>. START only lifts
          the block. You still choose texts call by call by pressing 1.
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
