"use client";
import React, { useRef, useCallback } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

export const CardContainer = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => <div className={cn("group/card perspective-[1000px]", className)}>{children}</div>;

export const CardBody = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useMotionValue(0), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 200, damping: 20 });

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      rotateX.set((py - 0.5) * -20);
      rotateY.set((px - 0.5) * 20);
      x.set(e.clientX - rect.left);
      y.set(e.clientY - rect.top);
    },
    [rotateX, rotateY, x, y]
  );
  const handleMouseLeave = useCallback(() => {
    rotateX.set(0);
    rotateY.set(0);
  }, [rotateX, rotateY]);

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className={cn("relative", className)}
    >
      {children}
    </motion.div>
  );
};

export const CardItem = ({
  children,
  className,
  translateZ = 0,
  as: Tag = "div",
}: {
  children: React.ReactNode;
  className?: string;
  translateZ?: number;
  as?: React.ElementType;
}) => {
  return (
    <Tag
      className={cn(className)}
      style={{ transform: `translateZ(${translateZ}px)`, transformStyle: "preserve-3d" }}
    >
      {children}
    </Tag>
  );
};