"use client";
import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function MovingBorder({
  children,
  borderRadius = "1.25rem",
  duration = 3000,
  className,
  containerClassName,
  borderClassName,
}: {
  children: React.ReactNode;
  borderRadius?: string;
  duration?: number;
  className?: string;
  containerClassName?: string;
  borderClassName?: string;
}) {
  return (
    <div
      className={cn("relative overflow-hidden p-[1px]", containerClassName)}
      style={{ borderRadius }}
    >
      <div
        className="absolute inset-0"
        style={{ borderRadius }}
      >
        <motion.div
          className={cn("absolute inset-[-200%] bg-[conic-gradient(from_0deg,#F00024,#FF263F,#8F0018,#F00024)]", borderClassName)}
          animate={{ rotate: 360 }}
          transition={{ duration: duration / 1000, repeat: Infinity, ease: "linear" }}
        />
      </div>
      <div
        className={cn("relative z-10 bg-ink", className)}
        style={{ borderRadius: `calc(${borderRadius} - 1px)` }}
      >
        {children}
      </div>
    </div>
  );
}