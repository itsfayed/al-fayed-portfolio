import type { Metadata } from "next";
import {
  Barlow_Condensed,
  DM_Sans,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/lib/constants";
import { MotionRoot } from "@/components/motion/MotionPrimitives";

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-barlow-condensed",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Al Fayed — Marketing & Creatives · Finance & Fintech",
    template: "%s | Al Fayed",
  },
  description:
    "Founder-level portfolio of Al Fayed — Marketing & Creatives Direction paired with Finance & Fintech valuation, equity screening, and R econometric analysis.",
  openGraph: {
    title: "Al Fayed — Marketing & Creatives · Finance & Fintech",
    description:
      "Explore brand launch campaigns, SaaS commercials, and institutional Finance & Fintech dossiers.",
    url: SITE_URL,
    siteName: "Al Fayed",
    images: [
      {
        url: "/images/hero_cutout.png",
        width: 920,
        height: 889,
        alt: "Al Fayed portrait",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Al Fayed — Marketing & Creatives · Finance & Fintech",
    description:
      "Brand direction, commercial video, and Finance & Fintech analysis.",
    images: ["/images/hero_cutout.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${barlowCondensed.variable} ${plusJakarta.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <MotionRoot>{children}</MotionRoot>
      </body>
    </html>
  );
}
