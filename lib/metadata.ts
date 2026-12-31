import type { Metadata } from "next";

export const OG_IMAGE =
  "https://ac.goit.global/fullstack/react/notehub-og-meta.jpg";

// Адресу продакшн-домену Vercel передає під час збірки
export const SITE_URL = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

interface PageMetadata {
  title: string;
  description: string;
  path: string;
}

/** Формує title, description і такі самі дані для Open Graph. */
export function createMetadata({
  title,
  description,
  path,
}: PageMetadata): Metadata {
  const url = `${SITE_URL}${path}`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url,
      siteName: "NoteHub",
      type: "website",
      images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: title }],
    },
  };
}
