import type { Metadata } from "next";
import NoteForm from "@/components/NoteForm/NoteForm";
import { OG_IMAGE, SITE_URL } from "@/lib/metadata";
import css from "./CreateNote.module.css";

const title = "Create note | NoteHub";
const description = "Create a new note. The draft is saved while you type.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    url: `${SITE_URL}/notes/action/create`,
    siteName: "NoteHub",
    type: "website",
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: title }],
  },
};

export default function CreateNote() {
  return (
    <main className={css.main}>
      <div className={css.container}>
        <h1 className={css.title}>Create note</h1>
        <NoteForm />
      </div>
    </main>
  );
}
