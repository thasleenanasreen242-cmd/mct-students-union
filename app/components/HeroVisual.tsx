"use client";
import { useRef } from "react";

export default function HeroVisual() {
  const ref = useRef<HTMLDivElement>(null);
  function move(event: React.PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "touch" || !ref.current) return;
    const bounds = ref.current.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    ref.current.style.setProperty("--mx", `${x * 18}px`);
    ref.current.style.setProperty("--my", `${y * 18}px`);
    ref.current.style.setProperty("--rx", `${-y * 4}deg`);
    ref.current.style.setProperty("--ry", `${x * 5}deg`);
  }
  function reset() {
    if (!ref.current) return;
    ref.current.style.setProperty("--mx", "0px");
    ref.current.style.setProperty("--my", "0px");
    ref.current.style.setProperty("--rx", "0deg");
    ref.current.style.setProperty("--ry", "0deg");
  }
  return <div ref={ref} className="hero-art hero-ribbon-visual" onPointerMove={move} onPointerLeave={reset} aria-label="Animated blue and crimson flowing ribbons against a starry night sky" role="img">
    <div className="ribbon-glow" />
    <div className="ribbon-caption"><span>MCT STUDENTS’ UNION</span><strong>Better<br/>together.</strong><small>SUPPORT / ACADEMICS / TRANSPARENCY</small></div>
    <span className="ribbon-orbit orbit-one"/><span className="ribbon-orbit orbit-two"/>
  </div>;
}
