import { notFound } from "next/navigation";

/** Any unknown /de/… address shows the German 404 (de/not-found.tsx) instead of the English global one. */
export default function UnknownGermanPage() {
  notFound();
}
