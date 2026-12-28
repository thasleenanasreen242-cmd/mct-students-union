"use client";

import { useRef, type ReactNode, type PointerEvent } from "react";

export default function HeroMotion({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  function move(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "touch" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    ref.current.style.setProperty("--hero-tilt-y", `${(x * 4).toFixed(2)}deg`);
    ref.current.style.setProperty("--hero-glow-x", `${((x + 0.5) * 100).toFixed(1)}%`);
    ref.current.style.setProperty("--hero-tilt-x", `${(-y * 3).toFixed(2)}deg`);
    ref.current.style.setProperty("--hero-glow-y", `${((y + 0.5) * 100).toFixed(1)}%`);
  }

  function reset() {
    if (!ref.current) return;
    ref.current.style.setProperty("--hero-tilt-x", "0deg");
    ref.current.style.setProperty("--hero-tilt-y", "0deg");
    ref.current.style.setProperty("--hero-glow-x", "50%");
    ref.current.style.setProperty("--hero-glow-y", "50%");
  }

  return (
    <div ref={ref} className={`hero-motion-wrap ${className}`} onPointerMove={move} onPointerLeave={reset}>
      {children}
    </div>
  );
}
