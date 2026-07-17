import { notFound } from "next/navigation";
import { CATEGORIES, getCategoryBySlug } from "@/lib/content/categories";
import { constructMetadata, BASE_URL } from "@/lib/seo";
import CategoryPageLayout from "@/components/category-page/CategoryPageLayout";

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) return {};
  return constructMetadata({
    title: category.seo?.title ?? category.title,
    description: category.seo?.description ?? category.description,
    path: `/category/${category.slug}`,
  });
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: category.title,
    description: category.description,
    url: `${BASE_URL}/category/${category.slug}`,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <CategoryPageLayout category={category} />
    </>
  );
}
