import NoteForm from "@/components/NoteForm/NoteForm";
import { createMetadata } from "@/lib/metadata";
import css from "./CreateNote.module.css";

export const metadata = createMetadata({
  title: "Create note | NoteHub",
  description: "Create a new note. The draft is saved while you type.",
  path: "/notes/action/create",
});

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
