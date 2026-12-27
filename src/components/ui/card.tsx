import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface CardProps extends ComponentPropsWithoutRef<"div"> {
  as?: Extract<ElementType, "div" | "article" | "section">;
  padding?: "none" | "sm" | "md" | "lg";
  elevated?: boolean;
}

const PADDING_CLASSES = {
  none: "",
  sm: "p-4",
  md: "p-5 sm:p-6",
  lg: "p-6 sm:p-8",
} as const;

export function Card({
  as: Component = "div",
  padding = "md",
  elevated = true,
  className,
  children,
  ...rest
}: CardProps) {
  return (
    <Component
      className={cn(
        "min-w-0 rounded-card border border-border bg-surface",
        elevated && "shadow-card",
        PADDING_CLASSES[padding],
        className,
      )}
      {...rest}
    >
      {children}
    </Component>
  );
}

export function CardHeader({
  className,
  ...rest
}: ComponentPropsWithoutRef<"div">) {
  return <div className={cn("flex flex-col gap-1.5", className)} {...rest} />;
}

export function CardTitle({
  as: Component = "h3",
  className,
  ...rest
}: ComponentPropsWithoutRef<"h3"> & {
  as?: Extract<ElementType, "h2" | "h3" | "h4">;
}) {
  return (
    <Component
      className={cn("text-lg font-semibold text-foreground", className)}
      {...rest}
    />
  );
}

export function CardDescription({
  className,
  ...rest
}: ComponentPropsWithoutRef<"p">) {
  return <p className={cn("text-sm leading-relaxed text-muted", className)} {...rest} />;
}

export function CardContent({
  className,
  ...rest
}: ComponentPropsWithoutRef<"div">) {
  return <div className={cn("mt-4", className)} {...rest} />;
}

export function CardFooter({
  className,
  children,
  ...rest
}: ComponentPropsWithoutRef<"div"> & { children: ReactNode }) {
  return (
    <div
      className={cn(
        "mt-5 flex flex-col gap-3 border-t border-border pt-4 sm:flex-row sm:items-center",
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}
