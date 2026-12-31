import type { MetadataRoute } from "next";

const SITE_URL = "https://lightboxenergy.com";

// Photos on the page, listed so Google Images can find the originals
const PHOTOS = [
  "banneker.jpg",
  "batteries3.jpg",
  "feasibility.jpg",
  "om.jpg",
  "greenroof2.jpg",
  "greenroof.jpg",
  "smartroof.jpg",
  "aacps.jpg",
  "wmata.jpg",
  "whitehouse.jpg",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
      images: PHOTOS.map((photo) => `${SITE_URL}/photos/${photo}`),
    },
  ];
}
