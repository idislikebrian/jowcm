import styles from "../page.module.css";
import {
  NO_SHARING_STATEMENT,
  OPERATOR_NAME,
  POLICY_EFFECTIVE_DATE,
  PROGRAM_NAME,
  SUPPORT_EMAIL,
} from "@/lib/site-config";

export const metadata = {
  title: "Privacy Policy — JOWCM",
};

export default function PrivacyPage() {
  return (
    <main className={styles.main}>
      <div
        className={styles.content}
        style={{ maxWidth: 640, margin: "0 auto", padding: "120px 20px 40px" }}
      >
        <h1>Privacy Policy — {PROGRAM_NAME}</h1>

        <p style={{ marginTop: 10 }}>
          <strong>Effective Date:</strong> {POLICY_EFFECTIVE_DATE}
        </p>

        <p style={{ marginTop: 20 }}>
          {PROGRAM_NAME} is a voicemail hotline and live radio stream operated
          by {OPERATOR_NAME}. This policy explains what we collect and why.
        </p>

        <h2 style={{ marginTop: 30 }}>Your voicemail may be broadcast publicly</h2>
        <p>
          Voicemails you leave may be played publicly on the JOWCM live radio
          stream. Your voice and anything you say can be heard by anyone who
          listens. We do not publish or announce your phone number.
        </p>

        <h2 style={{ marginTop: 30 }}>Information We Collect</h2>
        <ul>
          <li>
            Your phone number (from caller ID; it is not available if you
            block your number)
          </li>
          <li>Your voicemail recording and its length</li>
          <li>
            Call details: time of call, a call identifier, your call count and
            streak
          </li>
          <li>
            Your text-message choice on each call: whether you pressed 1 to
            opt in, the time, and the exact message you heard
          </li>
          <li>
            For callers who opt in: delivery status of the confirmation text
            and any STOP/START/HELP replies. We do not store the content of
            other texts sent to the hotline number.
          </li>
        </ul>

        <h2 style={{ marginTop: 30 }}>How We Use Information</h2>
        <ul>
          <li>To receive and play voicemails on the stream</li>
          <li>To number voicemails and track call streaks</li>
          <li>
            To send one confirmation text per call, only if you opted in on
            that call
          </li>
          <li>To keep records of text consent and comply with legal and carrier requirements</li>
          <li>To operate and troubleshoot the service</li>
        </ul>
        <p>
          If you decline texts, we still store your phone number and call
          streak so the hotline works; we just do not text you.
        </p>

        <h2 style={{ marginTop: 30 }}>Data Sharing</h2>
        <p>
          We do not sell your personal information. We use service providers
          to run the hotline, such as telephone and text-message delivery,
          hosting, and radio streaming. They process data on our behalf.
        </p>
        <p>{NO_SHARING_STATEMENT}</p>

        <h2 style={{ marginTop: 30 }}>Data Storage and Retention</h2>
        <p>
          Phone numbers, voicemails and consent records are stored on secured
          systems. We keep text-consent records for as long as needed to
          show that consent was given (currently at least four years).
          Voicemails are kept for the project&apos;s archive unless you ask us
          to remove yours.
        </p>

        <h2 style={{ marginTop: 30 }}>User Control</h2>
        <ul>
          <li>
            You can opt out of texts at any time by replying{" "}
            <strong>STOP</strong>
          </li>
          <li>
            You can ask us to delete your phone number or voicemail by emailing{" "}
            <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>. Voicemails
            already broadcast cannot be un-heard.
          </li>
        </ul>

        <h2 style={{ marginTop: 30 }}>Security</h2>
        <p>We take reasonable steps to protect your information.</p>

        <h2 style={{ marginTop: 30 }}>Contact</h2>
        <p>
          For data requests or questions:{" "}
          <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
        </p>
        <p>
          See also our <a href="/terms">Terms &amp; Conditions</a> and{" "}
          <a href="/sms">text confirmations page</a>.
        </p>

        <p style={{ marginTop: 40, fontSize: 12, opacity: 0.6 }}>
          Message and data rates may apply.
        </p>
      </div>
    </main>
  );
}
