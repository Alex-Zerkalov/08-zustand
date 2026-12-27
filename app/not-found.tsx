import { createMetadata } from "@/lib/metadata";
import css from "./Home.module.css";

export const metadata = createMetadata({
  title: "Page not found | NoteHub",
  description: "The page you are looking for does not exist.",
  path: "/not-found",
});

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
