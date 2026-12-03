"use client";
import React from "react";
import { cn } from "@/lib/utils";

export function OrbitingCircles({
  children,
  radius = 120,
  duration = 20,
  className,
  reverse = false,
}: {
  children: React.ReactNode;
  radius?: number;
  duration?: number;
  className?: string;
  reverse?: boolean;
}) {
  return (
    <div
      className={cn("absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2", className)}
      style={{ width: radius * 2, height: radius * 2 }}
    >
      <div
        className="absolute inset-0"
        style={{
          animation: `orbit ${duration}s linear infinite ${reverse ? "reverse" : ""}`,
        }}
      >
        <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2">{children}</div>
      </div>
      <style>{`@keyframes orbit { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}