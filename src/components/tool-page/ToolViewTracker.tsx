"use client";

import { useEffect } from "react";
import { track } from "@/lib/analytics/events";

interface ToolViewTrackerProps {
  slug: string;
  category: string;
}

/**
 * Fires `tool_view` on mount. Tool pages are statically generated, so a
 * page-view event has to come from the client at view time, not from the
 * server component that only runs once at build — hence this being a
 * separate tiny client component rather than a call inside ToolPageLayout.
 * Renders nothing; `track()` is a no-op until a real provider is wired in.
 */
export default function ToolViewTracker({ slug, category }: ToolViewTrackerProps) {
  useEffect(() => {
    track({ type: "tool_view", slug, category });
  }, [slug, category]);

  return null;
}
