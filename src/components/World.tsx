"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { detectTier, type Tier } from "@/lib/tier";

const WorldScene = dynamic(() => import("./WorldScene"), { ssr: false });

// One fixed canvas behind the whole page. Phones, reduced motion and no-WebGL get the CSS/SVG version instead.
export default function World() {
  const [tier, setTier] = useState<Tier>("css");
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTier(detectTier());
  }, []);

  useEffect(() => {
    document.documentElement.dataset.tier = tier;
  }, [tier]);

  useEffect(() => {
    const f = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", f);
    return () => document.removeEventListener("visibilitychange", f);
  }, []);

  if (tier === "css") return null;
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0">
      <WorldScene lite={tier === "lite"} active={!hidden} onLost={() => setTier("css")} />
    </div>
  );
}
