"use client";

import styles from "./page.module.css";
import ThreeScene from "@/components/ThreeScene";
import MenuBar from "@/components/MenuBar";
import BackgroundVideo from "@/components/BackgroundVideo";
import Ticker from "@/components/Ticker";
import Flash from "@/components/Flash";
import Voice from "@/components/Voice";
import PromptButton from "@/components/PromptButton";
import { MiniDialSplash } from "@/components/MiniDialSplash";
import { getCurrentPrompt } from "@/utils/prompts";
import { HOTLINE_DISPLAY, HOTLINE_TEL, OPERATOR_NAME } from "@/lib/site-config";

export default function HomePageClient() {
  return (
    <MiniDialSplash>
      <div className={styles.main}>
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
              Call <a href={`tel:${HOTLINE_TEL}`}>{HOTLINE_DISPLAY}</a> and
              leave a voicemail.
            </p>

            <p style={{ fontSize: 12, marginTop: 8, opacity: 0.7 }}>
              JOWCM is a voicemail hotline and live radio stream. Voicemails
              may be played publicly on the stream. After you call you can
              optionally choose a confirmation text (
              <a href="/sms">how it works</a>). Operated by {OPERATOR_NAME}.{" "}
              <a href="/privacy">Privacy</a> · <a href="/terms">Terms</a>
            </p>
          </div>
          <Voice />
          <MenuBar />
          <ThreeScene />
        </div>
      </div>
    </MiniDialSplash>
  );
}
