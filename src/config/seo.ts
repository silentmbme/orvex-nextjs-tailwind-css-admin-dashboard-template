import type { Metadata } from "next";

export const SITE_TITLE = "Orvex Next.js Tailwind CSS Admin Dashboard Template";

export const siteMetadata: Metadata = {
  applicationName: "Orvex",
  title: SITE_TITLE,
  description:
    "Orvex brings dashboards, customer relationships, commerce, subscriptions, and AI-assisted work into one connected workspace.",
  keywords: [
    "Orvex",
    "admin dashboard",
    "business workspace",
    "CRM",
    "eCommerce",
    "SaaS",
    "AI operations",
  ],
  authors: [{ name: "Orvex" }],
  creator: "Orvex",
  publisher: "Orvex",
  robots: { index: true, follow: true },
  icons: { icon: "/icon.svg" },
  openGraph: {
    type: "website",
    siteName: "Orvex",
    title: SITE_TITLE,
    description:
      "A connected workspace for dashboards, customer relationships, commerce, subscriptions, and AI-assisted work.",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description:
      "A connected workspace for dashboards, customer relationships, commerce, subscriptions, and AI-assisted work.",
  },
};
