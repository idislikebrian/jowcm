"use client";
import { useEffect, useState } from "react";
import styles from "@/components/FAQ.module.css";
import { OPERATOR_NAME } from "@/lib/site-config";
export default function Faq() {
  useEffect(() => {
    const coll = document.getElementsByClassName(styles.collapsible);

    const handleClick = function () {
      console.log("Button clicked:", this);
      this.classList.toggle(styles.active);
      const content = this.nextElementSibling;
      if (content.style.maxHeight) {
        content.style.maxHeight = null;
      } else {
        content.style.maxHeight = content.scrollHeight + "px";
      }
    };

    Array.from(coll).forEach((element) => {
      console.log("Adding event listener to:", element);
      element.addEventListener("click", handleClick);
    });

    return () => {
      Array.from(coll).forEach((element) => {
        element.removeEventListener("click", handleClick);
      });
    };
  }, []);

  return (
    <main className={styles.main}>
        <div className={styles.faq}>
          {faqItems.map((item, index) => (
            <div className={styles.question} key={index}>
              <button type="button" className={styles.collapsible}>
                {item.question}
              </button>
              <div className={styles.content}>
                <p>{item.answer}</p>
              </div>
            </div>
          ))}
        </div>
    </main>
  );
}

const faqItems = [
  {
    question: "How long can the voicemail be?",
    answer:
      "Messages max out at 60 seconds (press # when you're done). If you run out of time, please call back to leave part II. I encourage you.",
  },
  {
    question: "Will my number be shared or displayed?",
    answer:
      "Your phone number is never published or played on the stream. Your voice and anything you say in the voicemail may be played publicly, so only share what you're comfortable with anyone hearing.",
  },
  {
    question: "Can I call more than once?",
    answer:
      "Yes, please do. Share multiple stories or thoughts on different occasions.",
  },
  {
    question: "How will these voicemails be used?",
    answer:
      "Your messages may be played publicly on the live radio stream. The recordings are for this project (Journaling Outdoors Would Cure Me) and will not be used in any other way.",
  },
  {
    question: "Do you assume ownership of the stories?",
    answer:
      `Journaling Outdoors Would Cure Me and ${OPERATOR_NAME} do not assume ownership in any way of the stories told in these recordings.`,
  },
  {
    question: "Will any information be shared with third parties?",
    answer:
      "We don't sell or share your information with third parties for marketing, and mobile opt-in data is never shared with third parties. We use service providers to run the hotline (such as phone and text delivery and hosting). See our Privacy Policy. We'll never publish your phone number.",
  },
  {
    question: "How do call streaks work?",
    answer:
      "Your first call from a phone number starts a streak at 1. After that your streak is measured from your last counted call. A call at least 24 hours, but less than 48 hours, after it adds 1 and becomes your new last counted call. A call less than 24 hours after it is still recorded as a voicemail but does not change your streak. If 48 hours or more have passed, your next call restarts your streak at 1. Streaks are tracked by phone number, so they need a visible caller ID.",
  },
  {
    question: "Do I have to get a text?",
    answer:
      "No. When you call you'll be asked if you want one optional confirmation text. Press 1 to get it, or press 2 or wait to skip it. Either way you can leave your voicemail. Message and data rates may apply. Reply STOP to opt out or HELP for help. Texting the number does not start anything: JOWCM is voice-first.",
  },
  {
    question: "What if I make a mistake while recording?",
    answer:
      "Don’t worry! Just pause and continue. I appreciate the authenticity.",
  },
];
