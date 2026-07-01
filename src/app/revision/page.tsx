import type { Metadata } from "next";
import RevisionApp from "./RevisionApp";

export const metadata: Metadata = {
  title: "Révision Code — Quiz & Flashcards pour vos pauses",
  description:
    "Application interactive et pédagogique pour réviser le code (JavaScript, TypeScript, React, CSS, Git, algorithmes) pendant vos pauses de stage. Quiz à choix multiples, flashcards, suivi de progression.",
  robots: { index: false, follow: false },
};

export default function RevisionPage() {
  return <RevisionApp />;
}
