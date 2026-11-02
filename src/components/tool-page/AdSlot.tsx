interface AdSlotProps {
  position: "below-h1" | "in-content" | "bottom";
  /** Optional id to match an AdSense unit later. */
  slotId?: string;
}

/**
 * Display-ad placeholder. Renders an empty, zero-height responsive div with an
 * HTML comment, so it costs no layout shift today. When AdSense units exist,
 * paste each unit's markup in here (one file) rather than into every tool page.
 * No ad-network script is loaded by this component.
 */
export default function AdSlot({ position, slotId }: AdSlotProps) {
  const id = slotId ?? `tool-${position}`;
  return <div className="ad-slot w-full" data-ad-slot={id} aria-hidden="true" dangerouslySetInnerHTML={{ __html: `<!-- ad slot: ${id} -->` }} />;
}
