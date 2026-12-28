"use client";

import { useRef } from "react";

export default function HeroMotion({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  function move(event: React.PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "touch" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    ref.current.style.setProperty("--hero-x", `${x.toFixed(3)}`);
    ref.current.style.setProperty("--hero-y", `${y.toFixed(3)}`);
  }

  function reset() {
    if (!ref.current) return;
    ref.current.style.setProperty("--hero-x", "0");
    ref.current.style.setProperty("--hero-y", "0");
  }

  return (
    <div ref={ref} className={`hero-motion-wrap ${className}`} onPointerMove={move} onPointerLeave={reset}>
      {children}
    </div>
  );
}
