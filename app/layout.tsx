import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";

import "./globals.css";

import { SmoothScroll } from "@/components/SmoothScroll";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://banana-editor.vercel.app/"),
  title: "Banana Editor",
  description:
    "Banana Editor is an AI-powered image studio that helps you create, edit, and refine visuals in seconds — no design skills required.",
  creator: "aryankalra",
  openGraph: {
    title: "Banana Editor",
    description: ` "Banana Editor is an AI-powered image studio that helps you create, edit, and refine visuals in seconds — no design skills required."`,
    url: "https://banana-editor.vercel.app/",
    siteName: `https://banana-editor.vercel.app/`,
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Banana Editor",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  keywords: [
    "ai-image-editor",
    "nano banana",
    "gen ai images",
    "ai powered editor",
  ],
  verification: {
    google: "",
    yandex: "",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-zinc-950 text-zinc-200`}
      >
        <SmoothScroll>
          {children}
          <GoogleAnalytics gaId="G-S3BEXZXF1Y" />
        </SmoothScroll>
      </body>
    </html>
  );
}
