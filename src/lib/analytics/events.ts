/**
 * Analytics extension points. No analytics provider is installed —
 * `track()` is a no-op today. The point of defining the event contract now
 * is that when a real provider (Plausible, PostHog, GA, whatever) gets
 * wired in later, it happens in this one file. Shared layout components
 * (ToolPageLayout, etc.) call `track()` already, so individual tool/article
 * page.tsx files never need to change to gain analytics.
 */

export type AnalyticsEvent =
  | { type: "tool_view"; slug: string; category: string }
  | { type: "calculator_submit"; slug: string; fields?: Record<string, unknown> }
  | { type: "outbound_click"; from: string; to: string }
  | { type: "search"; query: string; resultCount: number }
  | { type: "category_visit"; categoryId: string };

export function track(event: AnalyticsEvent): void {
  if (process.env.NODE_ENV !== "production") {
    console.debug("[analytics:noop]", event);
  }
  // No provider wired up yet — intentionally a no-op in production.
}
