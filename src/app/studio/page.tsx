import type { Metadata } from "next";
import PhotoStudio from "@/components/PhotoStudio";

export const metadata: Metadata = {
  title: "Photo Studio — MIMI POP",
  description: "Add your own photo, adjust it and bring it to life with gentle motion, hearts and sparkles. Your photos stay private.",
};

export default function StudioPage() {
  return <PhotoStudio />;
}
