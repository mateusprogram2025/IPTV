"use client";
import React from "react";
import { cn } from "@/lib/utils";

export function ShimmerButton({
  children,
  className,
  background = "linear-gradient(135deg,#F00024,#8F0018)",
}: {
  children: React.ReactNode;
  className?: string;
  background?: string;
}) {
  return (
    <span
      className={cn(
        "group relative inline-flex items-center justify-center overflow-hidden rounded-full px-6 py-3 text-sm font-bold text-white transition-transform hover:scale-[1.02] active:scale-[0.98]",
        className
      )}
      style={{ background }}
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full"
      />
      <span className="relative z-10">{children}</span>
    </span>
  );
}
