export type Tier = "full" | "lite" | "css";

export function detectTier(): Tier {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return "css";
  if (window.matchMedia("(max-width: 767px), (pointer: coarse)").matches) return "css";
  try {
    const c = document.createElement("canvas");
    if (!(c.getContext("webgl2") || c.getContext("webgl"))) return "css";
  } catch {
    return "css";
  }
  const mem = (navigator as Navigator & { deviceMemory?: number }).deviceMemory;
  const cores = navigator.hardwareConcurrency ?? 4;
  return (mem !== undefined && mem < 4) || cores <= 4 ? "lite" : "full";
}
