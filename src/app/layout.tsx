import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/lib/constants";
import { MotionRoot } from "@/components/motion/MotionPrimitives";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Al Fayed — Brand Strategy, Marketing & Finance Intelligence",
    template: "%s | Al Fayed",
  },
  description:
    "Personal brand & multi-page portfolio of Al Fayed — combining Finance & Fintech analysis, brand positioning, marketing strategy, and creative direction.",
  openGraph: {
    title: "Al Fayed — Brand Strategy, Marketing & Finance Intelligence",
    description:
      "Commercial clarity meets creative execution across private equity research, banking analytics, brand launches, and campaign direction.",
    url: SITE_URL,
    siteName: "Al Fayed",
    images: [
      {
        url: "/images/hero_waistcoat_cutout.png",
        width: 682,
        height: 1024,
        alt: "Al Fayed editorial portrait",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Al Fayed — Brand Strategy, Marketing & Finance Intelligence",
    description:
      "Brand positioning, marketing strategy, and Finance & Fintech research.",
    images: ["/images/hero_waistcoat_cutout.png"],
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
      className={`${cormorant.variable} ${jakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="flex min-h-screen flex-col antialiased">
        <MotionRoot>
          <SiteHeader />
          <div className="flex-1">{children}</div>
          <SiteFooter />
        </MotionRoot>
      </body>
    </html>
  );
}
