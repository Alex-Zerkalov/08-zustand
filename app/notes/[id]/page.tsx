import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import type { Metadata } from "next";
import { connection } from "next/server";
import { cache } from "react";
import { fetchNoteById } from "@/lib/api/notes";
import { createMetadata } from "@/lib/metadata";
import NoteDetailsClient from "./NoteDetails.client";

interface NoteDetailsProps {
  params: Promise<{ id: string }>;
}

// Метадані й сторінка використовують одну нотатку, cache об'єднує запити
const getNote = cache(fetchNoteById);

export async function generateMetadata({
  params,
}: NoteDetailsProps): Promise<Metadata> {
  await connection();
  const { id } = await params;
  const note = await getNote(id).catch(() => null);

  return createMetadata({
    title: note ? `${note.title} | NoteHub` : "Note | NoteHub",
    description: note?.content.slice(0, 150) || "Note details in NoteHub.",
    path: `/notes/${id}`,
  });
}

export default async function NoteDetails({ params }: NoteDetailsProps) {
  // Без цього Next.js зберіг би сторінку нотатки після першого відкриття
  await connection();
  const { id } = await params;

  const queryClient = new QueryClient();
  await queryClient.prefetchQuery({
    queryKey: ["note", id],
    queryFn: () => getNote(id),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NoteDetailsClient />
    </HydrationBoundary>
  );
}
