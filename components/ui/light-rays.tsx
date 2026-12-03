"use client";
import React from "react";
import { cn } from "@/lib/utils";

export function LightRays({ className }: { className?: string }) {
  return (
    <div className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      {Array.from({ length: 6 }).map((_, i) => (
        <div
          key={i}
          className="absolute top-0 h-[120%] w-[2px] bg-gradient-to-b from-red-neon/40 to-transparent"
          style={{
            left: `${15 + i * 14}%`,
            transform: `rotate(${(i - 3) * 6}deg)`,
            transformOrigin: "top center",
            opacity: 0.5,
          }}
        />
      ))}
    </div>
  );
}