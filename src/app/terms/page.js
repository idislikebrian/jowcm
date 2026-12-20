import styles from "../page.module.css";
import {
  HOTLINE_DISPLAY,
  MAX_RECORDING_SECONDS,
  NO_SHARING_STATEMENT,
  OPERATOR_NAME,
  POLICY_EFFECTIVE_DATE,
  PROGRAM_NAME,
  SMS_INTERIM_AVAILABILITY,
  SUPPORT_EMAIL,
} from "@/lib/site-config";

export const metadata = {
  title: "Terms & Conditions — JOWCM",
};

export default function TermsPage() {
  return (
    <main className={styles.main}>
      <div
        className={styles.content}
        style={{ maxWidth: 640, margin: "0 auto", padding: "120px 20px 40px" }}
      >
        <h1>Terms & Conditions — JOWCM</h1>

        <p style={{ marginTop: 10 }}>
          <strong>Effective Date:</strong> {POLICY_EFFECTIVE_DATE}
        </p>

        <p style={{ marginTop: 20 }}>
          <strong>Program:</strong> {PROGRAM_NAME}
          <br />
          <strong>Operated by:</strong> {OPERATOR_NAME}
        </p>

        <h2 style={{ marginTop: 30 }}>What JOWCM is</h2>
        <p>
          JOWCM is a voicemail hotline and live radio stream. You call{" "}
          {HOTLINE_DISPLAY}, leave a voicemail of up to {MAX_RECORDING_SECONDS}{" "}
          seconds, and it may be played on the stream. JOWCM does not offer a
          text-message conversation or journaling by text. Texting the hotline
          number does not start or join anything.
        </p>

        <h2 style={{ marginTop: 30 }}>Voicemails may be broadcast publicly</h2>
        <p>
          By leaving a voicemail you allow JOWCM to play it publicly on the
          JOWCM live radio stream, where anyone listening can hear it. Only
          say what you are comfortable having heard by the public. We do not
          publish your phone number. You keep ownership of what you record.
        </p>

        <h2 style={{ marginTop: 30 }}>Text confirmations are temporarily unavailable</h2>
        <p>{SMS_INTERIM_AVAILABILITY}</p>
        <p>STOP and START handling remains available for existing consent records. Resume after STOP by replying START; START does not create consent or sign anyone up. No new SMS opt-in is offered while confirmations are disabled.</p>

        <h2 style={{ marginTop: 30 }}>Mobile information</h2>
        <p>{NO_SHARING_STATEMENT}</p>

        <h2 style={{ marginTop: 30 }}>Privacy</h2>
        <p>
          Your information is handled in accordance with our{" "}
          <a href="/privacy">Privacy Policy</a>.
        </p>

        <h2 style={{ marginTop: 30 }}>Liability</h2>
        <p>The service is provided “as is” without warranties of any kind.</p>

        <h2 style={{ marginTop: 30 }}>Contact</h2>
        <p>
          <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
        </p>

        <p style={{ marginTop: 40, fontSize: 12, opacity: 0.6 }}>
          Message and data rates may apply.
        </p>
      </div>
    </main>
  );
}
