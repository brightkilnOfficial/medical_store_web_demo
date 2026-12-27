import type { ReactNode } from "react";
import { PublicFooter } from "@/components/layout/public-footer";
import { PublicHeader } from "@/components/layout/public-header";
import { cn, FOCUS_RING } from "@/lib/utils";

export interface PublicShellProps {
  children: ReactNode;
  className?: string;
}

/** Shared public-page layout: skip link, sticky navbar, and main landmark. */
export function PublicShell({ children, className }: PublicShellProps) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <a
        href="#main-content"
        className={cn(
          "sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:inline-flex focus:min-h-11 focus:items-center focus:rounded-xl focus:bg-primary focus:px-4 focus:text-sm focus:font-semibold focus:text-white focus:shadow-card",
          FOCUS_RING,
        )}
      >
        Skip to main content
      </a>
      <PublicHeader />
      <main
        id="main-content"
        tabIndex={-1}
        className={cn("flex-1 scroll-mt-20 outline-none", className)}
      >
        {children}
      </main>
      <PublicFooter />
    </div>
  );
}
