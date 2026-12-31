import type { NextConfig } from "next";

// The Vercel toolbar only runs on preview deployments, so production
// doesn't need to trust its script host.
const isPreview = process.env.VERCEL_ENV === "preview";

const contentSecurityPolicy = [
  "default-src 'self'",
  // 'unsafe-inline' is needed by Next.js on statically rendered pages
  `script-src 'self' 'unsafe-inline'${isPreview ? " https://vercel.live" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "font-src 'self'",
  "img-src 'self' data:",
  "connect-src 'self'",
  `frame-src https://www.google.com${isPreview ? " https://vercel.live" : ""}`,
  "form-action 'self' https://formspree.io",
  "frame-ancestors 'self'",
  "base-uri 'self'",
  "object-src 'none'",
].join("; ");

const nextConfig: NextConfig = {
  // Don't advertise the framework to scanners
  poweredByHeader: false,
  images: {
    // AVIF is smaller than WebP; browsers without it still get WebP
    formats: ["image/avif", "image/webp"],
    // The image optimizer may only process our own photos
    localPatterns: [{ pathname: "/photos/**", search: "" }],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
          },
          { key: "Content-Security-Policy", value: contentSecurityPolicy },
        ],
      },
    ];
  },
};

export default nextConfig;
