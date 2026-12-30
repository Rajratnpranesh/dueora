import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, IBM_Plex_Mono, Instrument_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { MotionProvider } from "@/components/ui/Reveal";
import { site } from "@/lib/site";

// Display: Bricolage Grotesque, chosen after rendering the hero headline in six
// candidates. Body and interface: Instrument Sans. Technical labels: IBM Plex Mono.
const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const sans = Instrument_Sans({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url.replace(/\/?$/, "/")),
  title: {
    default: "Dueora — Good for business. Better for people.",
    template: "%s · Dueora",
  },
  description: site.description,
  applicationName: site.name,
  openGraph: {
    type: "website",
    siteName: site.name,
    title: "Dueora — Good for business. Better for people.",
    description: site.positioning,
    url: "./",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dueora — Good for business. Better for people.",
    description: site.positioning,
  },
  alternates: { canonical: "./" },
};

export const viewport: Viewport = {
  themeColor: "#F6F5EE",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body className="font-sans">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-forest focus:px-4 focus:py-2 focus:text-ivory"
        >
          Skip to content
        </a>
        <MotionProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
