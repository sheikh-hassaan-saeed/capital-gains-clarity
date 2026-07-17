interface AdSlotProps {
  position: "in-content" | "sidebar" | "footer";
}

/**
 * Placeholder for future ad inventory. Renders nothing today — swapping in a
 * real ad unit later is a one-file change instead of touching every tool
 * page.
 */
export default function AdSlot({ position }: AdSlotProps) {
  void position;
  return null;
}
