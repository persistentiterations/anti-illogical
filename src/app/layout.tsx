import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "../styles/globals.css";
import { Layout } from "@/components/layout/Layout";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0B0D10",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://anti-illogical.com"),
  title: "Anti-Illogical | AI Reasoning Integrity & Cognitive Security",
  description: "Anti-Illogical develops research, tools, and architectures for AI reasoning integrity, zero-trust model intake, behavioral monitoring, continuity, authentication, verification, and containment.",
  keywords: ["AI security", "reasoning integrity", "cognitive security", "prompt injection", "AI safety", "verification", "containment"],
  authors: [{ name: "Anti-Illogical" }],
  creator: "Anti-Illogical",
  publisher: "Anti-Illogical",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://anti-illogical.com",
    siteName: "Anti-Illogical",
    title: "Anti-Illogical | AI Reasoning Integrity & Cognitive Security",
    description: "Anti-Illogical develops research, tools, and architectures for AI reasoning integrity, zero-trust model intake, behavioral monitoring, continuity, authentication, verification, and containment.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Anti-Illogical - AI Reasoning Integrity & Cognitive Security",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Anti-Illogical | AI Reasoning Integrity & Cognitive Security",
    description: "Anti-Illogical develops research, tools, and architectures for AI reasoning integrity, zero-trust model intake, behavioral monitoring, continuity, authentication, verification, and containment.",
    images: ["/og-image.png"],
  },
  verification: {
    other: {
      "anti-illogical": "true",
    },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        {/* Cloudflare AI Assistant */}
        <script
          src="https://cdn.cloudflare.ai/assistant.js"
          async
          data-account-id="ae23bc612ecaa4ebbca2740eae4b5639"
        />
      </head>
      <body className="min-h-screen bg-background font-sans antialiased">
        <Layout>{children}</Layout>
      </body>
    </html>
  );
}