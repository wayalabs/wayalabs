import { notFound } from "next/navigation";

/** Unmatched paths render the localized 404 inside the site layout. */
export default function UnmatchedPage() {
  notFound();
}
