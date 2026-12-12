"use client";

import { useRef, type ReactNode } from "react";

// Glass panel with real CSS 3D: perspective tilt toward the pointer, a light sheen, and content lifted off the plate.
export default function Tilt({
  children,
  className = "",
  outerClassName = "",
  max = 5,
}: {
  children: ReactNode;
  className?: string;
  outerClassName?: string;
  max?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  function move(e: React.PointerEvent) {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--ry", `${(x - 0.5) * max * 2}deg`);
    el.style.setProperty("--rx", `${-(y - 0.5) * max * 2}deg`);
    el.style.setProperty("--mx", `${x * 100}%`);
    el.style.setProperty("--my", `${y * 100}%`);
    el.style.setProperty("--glow", "1");
  }
  function leave() {
    const el = ref.current;
    if (!el) return;
    ["--rx", "--ry", "--glow"].forEach((p) => el.style.removeProperty(p));
  }

  return (
    <div ref={ref} onPointerMove={move} onPointerLeave={leave} className={`tilt rounded-2xl ${outerClassName}`}>
      <div className="glass-plate" />
      <div className={`tilt-content ${className}`}>{children}</div>
    </div>
  );
}
