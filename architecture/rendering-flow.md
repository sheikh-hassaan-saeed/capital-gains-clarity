# Rendering Flow

## A tool page, end to end

```
app/tools/{slug}/page.tsx           (Server Component, ~15 lines)
  ├─ imports its Tool data from src/lib/content/tools/{slug}.ts
  ├─ export const metadata = buildContentMetadata(tool)
  └─ renders <ToolPageLayout tool={tool}><{Slug}Client /></ToolPageLayout>

ToolPageLayout (src/components/tool-page/ToolPageLayout.tsx)
  ├─ buildContentJsonLd(tool)         → <script type="application/ld+json"> tags
  ├─ <ToolViewTracker>                → client-side no-op analytics hook
  ├─ <ToolHero>                       → badge, H1, subtitle
  ├─ <ToolIntro>                      → intro paragraph
  ├─ {children}                       → the *Client.tsx calculator, untouched
  ├─ <HowToUse>                       → skipped if tool.howToUse is empty
  ├─ <FormulaBlock>                   → skipped if tool.formulas is unset
  ├─ <AdSlot position="in-content">   → renders null today
  ├─ {extraContent}                   → bespoke JSX, only for tools that need it
  ├─ <FAQSection>
  ├─ <RelatedContent> × 2             → getRelatedTools() / getRelatedArticles()
  └─ {footerContent}                  → bespoke JSX, e.g. references list
```

## Why the calculator stays a separate `children` prop

`*Client.tsx` files are Client Components (interactive state, no SSR). The
brief was explicit that calculator logic must not be touched during this
migration. Passing it as `children` means `ToolPageLayout` never imports or
knows about any specific calculator — it's just a slot. This is also why
`ToolPageLayout` itself can stay a Server Component even though what it
wraps isn't.

## Static generation

Every tool route is prerendered at build time (`○ Static` in the build
output) — `page.tsx` has no per-request data fetching. This is why
`ToolViewTracker` exists as a separate client component with a `useEffect`
rather than a `track()` call inside `ToolPageLayout` itself: a call in the
server component body would only fire once, at build time, not once per
visitor.
