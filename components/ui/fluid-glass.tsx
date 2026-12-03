"use client";
import React from "react";
import { cn } from "@/lib/utils";

export function FluidGlass({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.4)]",
        className
      )}
    >
      {children}
    </div>
  );
}