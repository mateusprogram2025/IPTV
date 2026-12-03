import React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Image
      src="/logo-official.png"
      alt="IPTV Play Brasil"
      width={200}
      height={60}
      priority
      className={cn("h-10 w-auto object-contain", className)}
    />
  );
}