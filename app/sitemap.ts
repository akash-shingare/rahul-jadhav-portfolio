import type { MetadataRoute } from "next";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.example.com"
).replace(/\/$/, "");

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  // Add every real route here as you create it (e.g. /ventures, /advisory, /contact)
  return [
    { url: SITE_URL, lastModified: now, changeFrequency: "monthly", priority: 1 },
  ];
}