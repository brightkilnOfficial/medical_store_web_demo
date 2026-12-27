import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { Skeleton } from "@/components/ui/skeleton";

export interface LoadingStateProps {
  title?: string;
  description?: string;
  variant?: "spinner" | "skeleton";
  skeletonLines?: number;
  className?: string;
}

export function LoadingState({
  title = "Loading…",
  description,
  variant = "spinner",
  skeletonLines = 3,
  className,
}: LoadingStateProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        "flex w-full flex-col items-center justify-center gap-3 rounded-card border border-border bg-surface px-6 py-12 text-center",
        className,
      )}
    >
      {variant === "spinner" ? (
        <>
          <Loader2 className="h-6 w-6 animate-spin text-primary" aria-hidden="true" />
          <p className="text-sm font-medium text-foreground">{title}</p>
          {description ? <p className="max-w-[52ch] text-sm text-muted">{description}</p> : null}
        </>
      ) : (
        <div className="flex w-full max-w-2xl flex-col gap-3">
          <Skeleton variant="text" height="1.5rem" width="45%" />
          {Array.from({ length: Math.max(1, skeletonLines) }, (_, index) => (
            <Skeleton key={index} variant="text" />
          ))}
          <span className="sr-only">{title}</span>
        </div>
      )}
    </div>
  );
}
