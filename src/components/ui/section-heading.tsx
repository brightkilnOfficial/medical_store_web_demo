import type { ElementType } from "react";
import { cn } from "@/lib/utils";

export interface SectionHeadingProps {
  title: string;
  description?: string;
  as?: Extract<ElementType, "h1" | "h2" | "h3">;
  align?: "start" | "center";
  id?: string;
  className?: string;
}

const TITLE_CLASSES = {
  h1: "text-3xl font-bold leading-tight sm:text-4xl",
  h2: "text-2xl font-semibold leading-snug sm:text-3xl",
  h3: "text-xl font-semibold leading-snug sm:text-2xl",
} as const;

export function SectionHeading({
  title,
  description,
  as: Component = "h2",
  align = "start",
  id,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-2",
        align === "center" && "items-center text-center",
        className,
      )}
    >
      <Component
        id={id}
        className={cn("scroll-mt-24 text-foreground", TITLE_CLASSES[Component])}
      >
        {title}
      </Component>
      {description ? (
        <p className="max-w-[65ch] text-sm leading-relaxed text-muted sm:text-base">
          {description}
        </p>
      ) : null}
    </div>
  );
}
