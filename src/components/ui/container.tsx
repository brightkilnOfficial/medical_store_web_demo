import type { ComponentPropsWithoutRef, ElementType } from "react";
import { cn } from "@/lib/utils";

export type ContainerSize = "sm" | "md" | "lg" | "full";

const SIZE_CLASSES: Record<ContainerSize, string> = {
  sm: "max-w-3xl",
  md: "max-w-5xl",
  lg: "max-w-7xl",
  full: "max-w-none",
};

export interface ContainerProps extends ComponentPropsWithoutRef<"div"> {
  size?: ContainerSize;
  as?: Extract<ElementType, "div" | "main" | "section" | "header" | "footer">;
}

export function Container({
  size = "lg",
  as: Component = "div",
  className,
  ...rest
}: ContainerProps) {
  return (
    <Component
      className={cn(
        "mx-auto w-full min-w-0 px-4 sm:px-6 lg:px-8",
        SIZE_CLASSES[size],
        className,
      )}
      {...rest}
    >
      {rest.children}
    </Component>
  );
}
