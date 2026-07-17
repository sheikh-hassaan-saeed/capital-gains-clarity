import { notFound } from "next/navigation";
import { GLOSSARY_ENTRIES, getGlossaryEntryBySlug } from "@/lib/content/glossary";
import { buildContentMetadata } from "@/lib/content/seo-service";
import GlossaryPageLayout from "@/components/glossary-page/GlossaryPageLayout";

export function generateStaticParams() {
  return GLOSSARY_ENTRIES.map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const entry = getGlossaryEntryBySlug(slug);
  if (!entry) return {};
  return buildContentMetadata(entry);
}

export default async function GlossaryEntryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const entry = getGlossaryEntryBySlug(slug);
  if (!entry) notFound();
  return <GlossaryPageLayout entry={entry} />;
}
