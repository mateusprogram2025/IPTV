"use client";
import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function BackgroundBeams({ className }: { className?: string }) {
  const beams = Array.from({ length: 12 });
  return (
    <div className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      {beams.map((_, i) => (
        <motion.div
          key={i}
          className="absolute h-[200%] w-[2px] bg-gradient-to-b from-transparent via-red-neon/60 to-transparent"
          style={{
            left: `${(i / beams.length) * 100}%`,
            top: "-50%",
          }}
          animate={{ y: ["-20%", "20%"], opacity: [0.1, 0.6, 0.1] }}
          transition={{
            duration: 4 + (i % 4),
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.3,
          }}
        />
      ))}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(240,0,36,0.08),transparent_70%)]" />
    </div>
  );
}