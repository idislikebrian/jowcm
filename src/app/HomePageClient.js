"use client";

import styles from "./page.module.css";
import ThreeScene from "@/components/ThreeScene";
import MenuBar from "@/components/MenuBar";
import BackgroundVideo from "@/components/BackgroundVideo";
import Ticker from "@/components/Ticker";
import Flash from "@/components/Flash";
import Voice from "@/components/Voice";
import PromptButton from "@/components/PromptButton";
import { DialSplash } from "@/components/DialSplash";
import { getCurrentPrompt } from "@/utils/prompts";

export default function HomePageClient({
  operatorName,
  policyDateNotice,
  hotlineDisplay,
  hotlineTel,
  smsInterimAvailability,
}) {
  return (
    <DialSplash>
      <div
        className={styles.main}
        data-operator-name={operatorName}
        data-policy-date-notice={policyDateNotice}
      >
        <BackgroundVideo />
        <Ticker text={getCurrentPrompt()} />

        <div className={styles.menu}>
          <PromptButton hoverText="info" />
        </div>
        <div className={styles.content}>
          <Flash
            blinkFrequency={2000}
            messageChangeFrequency={150}
            timeBetweenMessages={20000}
            messages={[
              "Call Now!",
              "Ramble On!",
              "Journaling",
              "Outdoors",
              "Would",
              "Cure",
              "Me",
              "Dial In!",
            ]}
          />
          <div style={{ position: "absolute", bottom: 20, left: "10%" }}>
            <p>
              Call <a href={`tel:${hotlineTel}`}>{hotlineDisplay}</a> and
              leave a voicemail.
            </p>

            <p style={{ fontSize: 12, marginTop: 8, opacity: 0.7 }}>
              JOWCM is a voicemail hotline and live radio stream.              Voicemails may be played publicly on the stream. {smsInterimAvailability} Operated by {operatorName}.{" "}
              <a href="/privacy">Privacy</a> · <a href="/terms">Terms</a>
            </p>
          </div>
          <Voice />
          <MenuBar />
          <ThreeScene />
        </div>
      </div>
    </DialSplash>
  );
}
