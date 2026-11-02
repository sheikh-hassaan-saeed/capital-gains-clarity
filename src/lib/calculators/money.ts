/** Round to the cent, tolerating binary-float noise (so 7.455 rounds to 7.46, not 7.45). */
export const round2 = (n: number): number => Math.round(Number((n * 100).toFixed(6))) / 100;

export function usd(n: number, decimals = 2): string {
  return n.toLocaleString("en-US", { style: "currency", currency: "USD", minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}

/** Plain number with thousands separators and up to `decimals` places (trailing zeros dropped). */
export function num(n: number, decimals = 2): string {
  return Number(n.toFixed(decimals)).toLocaleString("en-US", { maximumFractionDigits: decimals });
}

export function pct(n: number, decimals = 1): string {
  return `${Number(n.toFixed(decimals)).toLocaleString("en-US", { maximumFractionDigits: decimals })}%`;
}

/** null = empty, NaN = not a number. Accepts commas and a leading $. */
export function parseNumber(raw: string): number | null {
  const cleaned = raw.replace(/[$,\s]/g, "");
  if (cleaned === "") return null;
  const n = Number(cleaned);
  return Number.isFinite(n) ? n : NaN;
}
