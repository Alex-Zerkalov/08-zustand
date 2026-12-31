import type { Metadata } from "next";
import { OG_IMAGE, SITE_URL } from "@/lib/metadata";
import css from "./Home.module.css";

const title = "Page not found | NoteHub";
const description = "The page you are looking for does not exist.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    url: `${SITE_URL}/not-found`,
    siteName: "NoteHub",
    type: "website",
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: title }],
  },
};

export default function NotFound() {
  return (
    <main className={css.main}>
      <div className={css.container}>
        <h1 className={css.title}>404 - Page not found</h1>
        <p className={css.description}>
          Sorry, the page you are looking for does not exist.
        </p>
      </div>
    </main>
  );
}
