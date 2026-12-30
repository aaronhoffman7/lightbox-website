import "./globals.css";
import type { Metadata } from "next";
import { Nunito_Sans } from "next/font/google";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { Analytics } from "@vercel/analytics/react";

// Self-hosted fallback for devices without Avenir (Windows, Android)
const bodyFont = Nunito_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-fallback",
});

const SITE_URL = "https://lightboxenergy.com";
const SITE_NAME = "Lightbox Energy";
const OG_IMAGE = {
  url: "/og-image.jpg",
  width: 1200,
  height: 630,
  alt: "Aerial view of rooftop solar panels and green roofs",
};
const DESCRIPTION =
  "Solar, battery storage, EV charging, and green roof maintenance experts with offices in Washington, DC and Boston. Lightbox Energy plans, procures, and maintains clean energy systems and green roofs in DC, MD, VA, and MA.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Lightbox Energy | Solar, Battery Storage & Green Infrastructure",
    template: "%s | Lightbox Energy",
  },
  description: DESCRIPTION,
  keywords: [
    "solar consultant Washington DC",
    "solar consultant Boston",
    "solar owner's representative",
    "solar procurement",
    "solar feasibility study",
    "battery energy storage",
    "Massachusetts battery storage incentive",
    "EV charging make-ready",
    "energy optimization",
    "green roof maintenance",
    "green roofs DC",
    "green roof maintenance DC",
    "stormwater BMP maintenance",
    "solar operations and maintenance",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: "Lightbox Energy | Future-proofing the built environment",
    description: DESCRIPTION,
    locale: "en_US",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Lightbox Energy | Future-proofing the built environment",
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
  robots: { index: true, follow: true },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/photos/path2.jpg`,
  image: `${SITE_URL}${OG_IMAGE.url}`,
  // email is left out on purpose: harvesting bots read it from here
  telephone: "+1-771-244-2855",
  description: DESCRIPTION,
  address: {
    "@type": "PostalAddress",
    streetAddress: "1701 Rhode Island Ave NW",
    addressLocality: "Washington",
    addressRegion: "DC",
    postalCode: "20036",
    addressCountry: "US",
  },
  areaServed: [
    { "@type": "State", name: "District of Columbia" },
    { "@type": "State", name: "Maryland" },
    { "@type": "State", name: "Virginia" },
    { "@type": "State", name: "Massachusetts" },
    { "@type": "City", name: "Washington, DC" },
    { "@type": "City", name: "Boston" },
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Clean energy and green infrastructure services",
    itemListElement: [
      "Solar, Battery Storage & EV Infrastructure",
      "Energy Optimization & Management",
      "Procurement & Deployment",
      "Operations & Maintenance",
      "Green Infrastructure & Roof Stewardship",
    ].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
  },
  knowsAbout: [
    "Solar PV",
    "Battery energy storage",
    "EV charging infrastructure",
    "Energy optimization",
    "Green roofs",
    "Green roof maintenance",
    "Stormwater BMPs",
    "Solar procurement",
    "Owner's representative services",
    "Solar feasibility studies",
    "Operations and maintenance",
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={bodyFont.variable}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <Header />
        <main>{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
