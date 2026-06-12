import type { Metadata } from "next";
import { Fraunces, Inter, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  axes: ["opsz"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

const description =
  "Senior Performance Marketer & Meta Ads Specialist. ₹3.9 Cr ad spend managed across 7 D2C brands, 4.91× best campaign ROAS, 196M+ impressions. Real numbers, real campaigns.";

export const metadata: Metadata = {
  metadataBase: new URL("https://harshchandel.in"),
  title: "Harsh Chandel — Performance Marketer · Meta Ads Specialist",
  description,
  keywords: [
    "performance marketing",
    "Meta Ads",
    "Facebook Ads",
    "D2C growth",
    "ecommerce scaling",
    "ROAS",
    "India",
  ],
  authors: [{ name: "Harsh Chandel" }],
  openGraph: {
    title: "Harsh Chandel — Performance Marketer",
    description,
    url: "https://harshchandel.in",
    siteName: "Harsh Chandel",
    images: [{ url: "/og.png", width: 1200, height: 630 }],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Harsh Chandel — Performance Marketer",
    description,
    images: ["/og.png"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable} ${mono.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
