import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { getSiteSettings } from "@/lib/content";

const TITLE = "Villa Tama — Private Cycladic beachfront property, Mykonos";
const DESCRIPTION =
  "Set above a secluded sandy beach in Aleomandra, Mykonos, Tama is a private Cycladic property for up to 14 guests — seven bedrooms, an in-house chef, a wellness area and a heated pool overlooking Delos.";

/* Link previews fetch the share image from this address, so it must be the
   domain the site is actually served on. Vercel sets the production domain
   (the vercel.app one today, tamamykonos.com once that is connected). */
const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://tamamykonos.com");

/* The share image itself is app/opengraph-image.jpg (and twitter-image.jpg),
   which every page inherits. */
export const metadata: Metadata = {
  title: {
    default: TITLE,
    template: "%s — Villa Tama",
  },
  description: DESCRIPTION,
  metadataBase: new URL(SITE_URL),
  openGraph: {
    type: "website",
    siteName: "Villa Tama",
    locale: "en_GB",
  },
  twitter: { card: "summary_large_image" },
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const site = await getSiteSettings();
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head>
        <link rel="preload" href="/fonts/AngieSansStd-Regular.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/AngieSansStd-Bold.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body className="min-h-screen bg-sand">
        <Navbar site={site} />
        {children}
        <Footer site={site} />
      </body>
    </html>
  );
}
