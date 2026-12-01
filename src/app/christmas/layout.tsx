import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  generatePageMetadata,
  getPageSEO,
  getPageVisibility,
  RenderSchema,
} from "@/utils/seo";

export async function generateMetadata(): Promise<Metadata> {
  const metadata = await generatePageMetadata(
    "christmas",
    "Christmas 2026 at Seven Stars | Marsh Baldon, Oxford",
    "Festive dining, Christmas parties and Christmas Day at The Seven Stars, a countryside gastro pub in Marsh Baldon, Oxford. Book your Christmas table on 01865 343337."
  );

  return {
    ...metadata,
    alternates: {
      canonical: "https://sevenstarsatmb.co.uk/christmas",
    },
  };
}

export default async function ChristmasLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Visibility guard (controlled from CMS → Christmas → Page Visibility Status).
  // Draft or deleted pages return a real 404. If the CMS is unreachable we
  // fail open and render the page with its built-in default content.
  const visibility = await getPageVisibility("christmas");
  if (visibility === "draft" || visibility === "missing") {
    notFound();
  }

  const seo = await getPageSEO("christmas");
  const schema = seo?.schema;

  return (
    <>
      {schema && <RenderSchema schema={schema} id="christmas-schema" />}
      {children}
    </>
  );
}
