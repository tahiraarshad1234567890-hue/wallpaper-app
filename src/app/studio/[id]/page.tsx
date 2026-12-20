import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PhotoStudio from "@/components/PhotoStudio";

export const metadata: Metadata = { title: "Edit photo — MIMI POP" };

export default async function EditPhotoPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const photoId = Number(id);
  if (!Number.isInteger(photoId) || photoId <= 0) notFound();
  return <PhotoStudio photoId={photoId} />;
}
