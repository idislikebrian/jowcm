import styles from "../app/page.module.css";
import Image from "next/image";
import Call from "./Call";
import { SMS_INTERIM_AVAILABILITY, STREAMING_SCHEDULE } from "@/lib/site-config";

export default function Info() {
  return (
    <main className={styles.main}>
      <div className={styles.hero}>
        <div className={styles.logo}>
          <img src="logo.svg" alt="JOWCM logo"></img>
          <div className={styles.buttonSpace}>
            <Call />
          </div>
        </div>
        <div className={styles.schedule}>
          <p>{STREAMING_SCHEDULE}</p>
        </div>
        <div className={styles.tutorial}>
          <div>
            <p className={styles.num}>i</p>
            <p>
              Tap the number above.<br></br>Wait for the
              beep.
            </p>
          </div>
          <div>
            <p className={styles.num}>ii</p>
            <p>Leave a message.<br></br>Follow the prompt, or do your own thing.</p>
          </div>
          <div>
            <p className={styles.num}>iii</p>
            <p>
              Hang up.<br></br>Touch some grass.
            </p>
          </div>
        </div>
        <div>
          <p className={styles.fine}>
            * Remember, your voicemail can be completely anonymous. Feel free to
            share your name and details but only if you&apos;re comfortable
            doing so.
          </p>
          <p className={styles.fine}>
            * Recordings max out at 60 seconds — if you have a long story, call
            back and leave another message.
          </p>
          <p className={styles.fine}>{SMS_INTERIM_AVAILABILITY}</p>
        </div>
      </div>
    </main>
  );
}
