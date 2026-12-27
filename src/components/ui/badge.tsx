import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

export type BadgeVariant =
  | "neutral"
  | "primary"
  | "secondary"
  | "success"
  | "warning"
  | "danger";

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  neutral: "bg-background text-muted border-border",
  primary: "bg-primary/10 text-primary border-primary/20",
  secondary: "bg-secondary-soft text-secondary border-secondary/20",
  success: "bg-accent-soft text-accent border-accent/20",
  warning: "bg-warning-soft text-warning border-warning/20",
  danger: "bg-danger-soft text-danger border-danger/20",
};

const DOT_CLASSES: Record<BadgeVariant, string> = {
  neutral: "bg-muted",
  primary: "bg-primary",
  secondary: "bg-secondary",
  success: "bg-accent",
  warning: "bg-warning",
  danger: "bg-danger",
};

export interface BadgeProps extends ComponentPropsWithoutRef<"span"> {
  variant?: BadgeVariant;
  size?: "sm" | "md";
  dot?: boolean;
}

export function Badge({
  variant = "neutral",
  size = "md",
  dot = false,
  className,
  children,
  ...rest
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex max-w-full items-center gap-1.5 rounded-full border font-medium",
        size === "sm" ? "px-2.5 py-0.5 text-xs" : "px-3 py-1 text-xs",
        VARIANT_CLASSES[variant],
        className,
      )}
      {...rest}
    >
      {dot ? (
        <span
          className={cn("h-1.5 w-1.5 shrink-0 rounded-full", DOT_CLASSES[variant])}
          aria-hidden="true"
        />
      ) : null}
      <span className="min-w-0 truncate">{children}</span>
    </span>
  );
}
