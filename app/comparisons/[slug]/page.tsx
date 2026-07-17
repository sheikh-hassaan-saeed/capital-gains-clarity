import { notFound } from "next/navigation";
import { COMPARISONS, getComparisonBySlug } from "@/lib/content/comparisons";
import { buildContentMetadata } from "@/lib/content/seo-service";
import ComparisonPageLayout from "@/components/comparison-page/ComparisonPageLayout";

export function generateStaticParams() {
  return COMPARISONS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const comparison = getComparisonBySlug(slug);
  if (!comparison) return {};
  return buildContentMetadata(comparison);
}

export default async function ComparisonPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const comparison = getComparisonBySlug(slug);
  if (!comparison) notFound();
  return <ComparisonPageLayout comparison={comparison} />;
}
