import "./globals.css";
import { OPERATOR_IS_PLACEHOLDER } from "@/lib/site-config";

const SITE_NAME = "Journaling Outdoors Would Cure Me";
const SITE_DESCRIPTION = "Call in. Speak your truth after the tone.";
const SITE_URL = process.env.NEXT_PUBLIC_URL || "https://journalingoutdoorswouldcureme.live";

export const metadata = {
  title: SITE_NAME,
  description: SITE_DESCRIPTION,
  metadataBase: new URL(SITE_URL),
  openGraph: {
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    siteName: SITE_NAME,
    type: "website",
    images: [{ url: "/api/og/home", width: 1200, height: 630, alt: "JOWCM phone hotline" }],
  },
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.ico",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    images: ["/api/og/home"],
  },
  // A build without a real operator name (preview only) must not be indexed.
  ...(OPERATOR_IS_PLACEHOLDER ? { robots: { index: false, follow: false } } : {}),
  category: "art center",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
