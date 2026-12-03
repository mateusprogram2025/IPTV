"use client";
import React from "react";
import { cn } from "@/lib/utils";

export function GlowingEffect({
  className,
  spread = 40,
}: {
  className?: string;
  spread?: number;
}) {
  return (
    <div
      className={cn("pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100", className)}
      style={{
        background: `radial-gradient(${spread}px circle at var(--gx,50%) var(--gy,50%), rgba(255,38,63,0.35), transparent 70%)`,
      }}
    />
  );
}

export function useGlowMouse(ref: React.RefObject<HTMLElement>) {
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const handler = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--gx", `${e.clientX - r.left}px`);
      el.style.setProperty("--gy", `${e.clientY - r.top}px`);
    };
    el.addEventListener("mousemove", handler);
    return () => el.removeEventListener("mousemove", handler);
  }, [ref]);
}