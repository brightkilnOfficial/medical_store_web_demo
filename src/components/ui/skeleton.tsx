import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

export type SkeletonVariant = "text" | "circle" | "rect";

export interface SkeletonProps {
  variant?: SkeletonVariant;
  width?: CSSProperties["width"];
  height?: CSSProperties["height"];
  className?: string;
}

const VARIANT_CLASSES: Record<SkeletonVariant, string> = {
  text: "h-4 w-full rounded-md",
  circle: "h-11 w-11 rounded-full",
  rect: "h-28 w-full rounded-card",
};

export function Skeleton({
  variant = "text",
  width,
  height,
  className,
}: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      style={{ width, height }}
      className={cn("animate-pulse bg-border/70", VARIANT_CLASSES[variant], className)}
    />
  );
}
