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
// Shown in search results, which cut off around 155-160 characters
const META_DESCRIPTION =
  "Solar, battery storage, EV charging, and green roof maintenance in DC, MD, VA, and MA. Lightbox Energy plans, procures, and maintains clean energy systems.";
const DESCRIPTION =
  "Solar, battery storage, EV charging, and green roof maintenance experts with offices in Washington, DC and Boston. Lightbox Energy plans, procures, and maintains clean energy systems and green roofs in DC, MD, VA, and MA.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Solar, Storage & Green Roofs in DC & Boston | Lightbox Energy",
    template: "%s | Lightbox Energy",
  },
  description: META_DESCRIPTION,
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
    description: META_DESCRIPTION,
    locale: "en_US",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Lightbox Energy | Future-proofing the built environment",
    description: META_DESCRIPTION,
    images: [OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    // let Google show full-size image previews and untrimmed snippets
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
};

const BUSINESS_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;

const AREA_SERVED = [
  { "@type": "State", name: "District of Columbia" },
  { "@type": "State", name: "Maryland" },
  { "@type": "State", name: "Virginia" },
  { "@type": "State", name: "Massachusetts" },
  { "@type": "City", name: "Washington, DC" },
  { "@type": "City", name: "Boston" },
];

// Descriptions repeat the copy on the page: Google expects the two to match
const SERVICES = [
  {
    name: "Solar, Battery Storage & EV Infrastructure",
    description:
      "Integrated clean energy systems that prepare roofs, land, or parking areas for solar, batteries, and electric vehicle charging, including make-ready assessments and designs.",
  },
  {
    name: "Energy Optimization & Management",
    description:
      "Data-driven building performance optimization using battery storage, load shifting, and peak demand strategies to lower costs and emissions, with support for rebates, production incentives, and tax credits.",
  },
  {
    name: "Procurement & Deployment",
    description:
      "Oversight of solar, storage, and EV charger projects from deal structuring and RFP development through engineering, construction, and commissioning.",
  },
  {
    name: "Operations & Maintenance",
    description:
      "Proactive maintenance and performance monitoring for clean energy assets, including warranties, preventive care, and troubleshooting.",
  },
  {
    name: "Green Infrastructure & Roof Stewardship",
    description:
      "Long-term management of green infrastructure including green roofs, bioretention systems, and other stormwater BMPs.",
  },
  {
    name: "Green Roof Maintenance",
    description: "Green roof maintenance, with quotes and site walks available on request.",
  },
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": BUSINESS_ID,
      name: SITE_NAME,
      alternateName: "Lightbox",
      slogan: "Future-proofing the built environment",
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/photos/path2.jpg`,
        width: 653,
        height: 274,
      },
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
      areaServed: AREA_SERVED,
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Clean energy and green infrastructure services",
        itemListElement: SERVICES.map((service) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            ...service,
            provider: { "@id": BUSINESS_ID },
            areaServed: AREA_SERVED,
          },
        })),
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
    },
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: SITE_URL,
      name: SITE_NAME,
      alternateName: "Lightbox",
      inLanguage: "en-US",
      publisher: { "@id": BUSINESS_ID },
    },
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
