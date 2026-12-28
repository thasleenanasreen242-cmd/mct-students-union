"use client";
import { useRef, type PointerEvent } from "react";

export default function HeroVisual() {
  const ref = useRef<HTMLDivElement>(null);
  function move(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "touch" || !ref.current) return;
    const bounds = ref.current.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    ref.current.style.setProperty("--mx", `${x * 16}px`);
    ref.current.style.setProperty("--my", `${y * 16}px`);
    ref.current.style.setProperty("--rx", `${-y * 5}deg`);
    ref.current.style.setProperty("--ry", `${x * 7}deg`);
  }
  function reset() {
    if (!ref.current) return;
    ref.current.style.setProperty("--mx", "0px");
    ref.current.style.setProperty("--my", "0px");
    ref.current.style.setProperty("--rx", "0deg");
    ref.current.style.setProperty("--ry", "0deg");
  }
  return (
    <div ref={ref} className="hero-art mct-legal-world" onPointerMove={move} onPointerLeave={reset} aria-label="Interactive three-dimensional legal knowledge sculpture with floating scales, books and orbital rings" role="img">
      <div className="legal-world-stars" />
      <div className="legal-world-halo" />
      <div className="legal-world-orbit legal-world-orbit-a" />
      <div className="legal-world-orbit legal-world-orbit-b" />
      <div className="legal-world-platform"><span /><span /><span /></div>
      <div className="legal-world-column column-left"><i /><b /><em /></div>
      <div className="legal-world-column column-right"><i /><b /><em /></div>
      <div className="legal-world-book"><span className="book-cover"><i>LEX</i><b>✦</b></span><span className="book-pages" /></div>
      <div className="legal-world-scales">
        <span className="scale-finial" /><span className="scale-crossbar" />
        <span className="scale-chain chain-left" /><span className="scale-chain chain-right" />
        <span className="scale-pan pan-left" /><span className="scale-pan pan-right" />
        <span className="scale-stem" /><span className="scale-foot" />
      </div>
      <div className="legal-world-token token-one"><span>§</span></div>
      <div className="legal-world-token token-two"><span>⚖</span></div>
      <div className="legal-world-token token-three"><span>¶</span></div>
      <div className="legal-world-label label-top"><i /> JUSTICE IN MOTION</div>
      <div className="legal-world-label label-bottom">MCT <span>·</span> LEARN / LEAD / BELONG</div>
      <div className="legal-world-caption"><strong>THE LAW<br/>IN MOTION.</strong><span>STUDENT VOICE · KNOWLEDGE · COMMUNITY</span></div>
    </div>
  );
}
