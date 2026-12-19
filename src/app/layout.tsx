import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/lib/constants";
import { MotionRoot } from "@/components/motion/MotionPrimitives";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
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
    default: "Al Fayed | Finance & Fintech · Marketing & Creatives",
    template: "%s | Al Fayed",
  },
  description:
    "Personal portfolio of Al Fayed, a Finance & Fintech graduate covering company valuation, bank and NBFI screening, undergraduate bank profitability research, credit assessment and financial modelling.",
  openGraph: {
    title: "Al Fayed | Finance & Fintech · Marketing & Creatives",
    description:
      "Finance & Fintech portfolio covering company valuation, banking and NBFI screening, undergraduate panel data research and financial modelling.",
    url: SITE_URL,
    siteName: "Al Fayed",
    images: [
      {
        url: "/images/hero_waistcoat_cutout.png",
        width: 682,
        height: 1024,
        alt: "Al Fayed portrait",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Al Fayed | Finance & Fintech · Marketing & Creatives",
    description:
      "Finance & Fintech portfolio covering company valuation, banking research, financial modelling and credit assessment.",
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
        <MotionRoot>{children}</MotionRoot>
      </body>
    </html>
  );
}
