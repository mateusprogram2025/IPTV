"use client";
import React from "react";
import { cn } from "@/lib/utils";

export function OrbitImages({
  images,
  className,
}: {
  images: string[];
  className?: string;
}) {
  return (
    <div className={cn("relative h-64 w-64", className)}>
      {images.map((src, i) => {
        const angle = (i / images.length) * 360;
        return (
          <div
            key={i}
            className="absolute left-1/2 top-1/2"
            style={{
              transform: `rotate(${angle}deg) translate(110px) rotate(-${angle}deg)`,
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt="" className="h-12 w-12 rounded-full border border-red/40 object-cover" />
          </div>
        );
      })}
    </div>
  );
}