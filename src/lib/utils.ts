export type ClassValue = string | false | null | undefined;

/** Join conditional class names without extra runtime dependencies. */
export function cn(...values: ClassValue[]): string {
  return values.filter(Boolean).join(" ");
}

export const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background";
