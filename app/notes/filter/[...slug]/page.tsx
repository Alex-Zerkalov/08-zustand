import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { fetchNotes } from "@/lib/api/notes";
import { createMetadata } from "@/lib/metadata";
import { NOTE_TAGS } from "@/types/note";
import NotesClient from "./Notes.client";

interface NotesByTagProps {
  params: Promise<{ slug: string[] }>;
}

export async function generateMetadata({
  params,
}: NotesByTagProps): Promise<Metadata> {
  const { slug } = await params;
  const filter = slug[0] === "all" ? "All" : slug[0];

  return createMetadata({
    title: `${filter} notes | NoteHub`,
    description:
      slug[0] === "all"
        ? "All personal notes without a filter."
        : `Personal notes with the "${filter}" tag.`,
    path: `/notes/filter/${slug.join("/")}`,
  });
}

export default async function NotesByTag({ params }: NotesByTagProps) {
  // Без цього Next.js зберіг би сторінку після першого відкриття
  await connection();
  const { slug } = await params;

  // «all» означає «без фільтра», такого тега на сервері немає
  const tag = NOTE_TAGS.find((item) => item === slug[0]);
  if (slug.length > 1 || (!tag && slug[0] !== "all")) {
    notFound();
  }

  const queryClient = new QueryClient();
  await queryClient.prefetchQuery({
    queryKey: ["notes", 1, "", tag],
    queryFn: () => fetchNotes({ page: 1, search: "", tag }),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      {/* key скидає пошук і номер сторінки після зміни фільтра */}
      <NotesClient key={slug[0]} tag={tag} />
    </HydrationBoundary>
  );
}
