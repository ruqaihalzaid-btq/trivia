"use client";

import { useRef, type ReactNode } from "react";

const MAX = 4; // degrees

/** Tilts its child a few degrees toward the mouse, for a 3D sign effect. Off for touch and reduced motion. */
export default function Tilt({ className, children }: { className?: string; children: ReactNode }) {
  const el = useRef<HTMLDivElement>(null);

  function move(e: React.PointerEvent) {
    const node = el.current;
    if (!node || e.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = node.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    node.style.setProperty("--ry", `${(x * MAX * 2).toFixed(2)}deg`);
    node.style.setProperty("--rx", `${(-y * MAX * 2).toFixed(2)}deg`);
  }

  function leave() {
    el.current?.style.removeProperty("--rx");
    el.current?.style.removeProperty("--ry");
  }

  return (
    <div ref={el} className={className} onPointerMove={move} onPointerLeave={leave}>
      {children}
    </div>
  );
}
