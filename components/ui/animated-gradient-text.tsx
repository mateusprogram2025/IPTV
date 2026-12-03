"use client";
import React from "react";
import { cn } from "@/lib/utils";

export function AnimatedGradientText({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-block bg-gradient-to-r from-white via-red-neon to-red bg-[length:200%_auto] animate-[gradientShift_4s_linear_infinite] bg-clip-text text-transparent",
        className
      )}
      style={{ animation: "gradientShift 4s linear infinite" }}
    >
      {children}
      <style>{`@keyframes gradientShift { 0%{background-position:0% center} 100%{background-position:200% center} }`}</style>
    </span>
  );
}