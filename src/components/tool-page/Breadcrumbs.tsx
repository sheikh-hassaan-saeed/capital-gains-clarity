import Link from "next/link";

export interface Crumb {
  name: string;
  path?: string;
}

interface BreadcrumbsProps {
  items: Crumb[];
}

/**
 * Visible breadcrumb trail. Not currently mounted on tool pages (they've
 * never shown one, and adding it would be a visual change), but available
 * for category/guide pages that want one. `buildBreadcrumbJsonLd` in
 * `src/lib/content/toolSeo.ts` covers the schema.org side independently.
 */
export default function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className="text-xs text-slate-400">
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((item, i) => (
          <li key={item.name} className="flex items-center gap-1.5">
            {i > 0 && <span aria-hidden="true">/</span>}
            {item.path ? (
              <Link href={item.path} className="hover:text-slate-600">{item.name}</Link>
            ) : (
              <span className="text-slate-600">{item.name}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
