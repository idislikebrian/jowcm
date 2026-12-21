import HomePageClient from "./HomePageClient";
import { getCurrentPrompt, getISOWeek } from "@/utils/prompts";
import {
  HOTLINE_DISPLAY,
  HOTLINE_TEL,
  SMS_INTERIM_AVAILABILITY,
  resolveOperator,
  resolvePolicyRelease,
} from "@/lib/site-config";

export function generateMetadata() {
  const week = getISOWeek();
  const prompt = getCurrentPrompt();
  const imageUrl = `/api/og/home?week=${week}`;

  return {
    title: "Journaling Outdoors Would Cure Me",
    description: prompt,
    openGraph: {
      title: "Journaling Outdoors Would Cure Me",
      description: prompt,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: `601 OUT SIDE. Current prompt: ${prompt}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "Journaling Outdoors Would Cure Me",
      description: prompt,
      images: [imageUrl],
    },
  };
}

export default function Home() {
  const operator = resolveOperator(process.env);
  const policyRelease = resolvePolicyRelease(process.env);

  return (
    <HomePageClient
      operatorName={operator.name}
      policyDateNotice={policyRelease.notice}
      hotlineDisplay={HOTLINE_DISPLAY}
      hotlineTel={HOTLINE_TEL}
      smsInterimAvailability={SMS_INTERIM_AVAILABILITY}
    />
  );
}
