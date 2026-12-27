"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, MapPin, Menu, Plus } from "lucide-react";
import { MobileNavDrawer } from "@/components/layout/mobile-nav-drawer";
import { PublicLocationDialog } from "@/components/layout/public-location-dialog";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { BRAND, PUBLIC_NAV_ITEMS, ROUTES } from "@/lib/constants";
import { cn, FOCUS_RING } from "@/lib/utils";

/** Sticky public navbar with desktop links, location dialog trigger, and mobile drawer. */
export function PublicHeader() {
  const pathname = usePathname();
  const [locationOpen, setLocationOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-border bg-surface shadow-[0_1px_2px_rgb(15_23_42/0.04)]">
        <Container className="flex h-16 items-center justify-between gap-2 md:h-[72px] md:gap-3">
          <Link
            href={ROUTES.home}
            className={cn(
              "inline-flex min-h-11 shrink-0 items-center gap-2 rounded-xl pr-1 transition-opacity duration-150 hover:opacity-90 sm:gap-2.5",
              FOCUS_RING,
            )}
          >
            <span
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary text-white shadow-sm sm:h-10 sm:w-10"
              aria-hidden="true"
            >
              <Plus className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={2.5} />
            </span>
            <span
              translate="no"
              className="whitespace-nowrap text-sm font-semibold tracking-tight text-foreground sm:text-base"
            >
              {BRAND.name}
            </span>
          </Link>

          <nav aria-label="Primary navigation" className="hidden md:block">
            <ul className="flex items-center gap-1">
              {PUBLIC_NAV_ITEMS.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isActive ? "page" : undefined}
                      className={cn(
                        "relative inline-flex min-h-11 items-center rounded-xl px-2.5 text-sm font-medium transition-colors duration-150 lg:px-3.5",
                        "after:absolute after:inset-x-2.5 after:bottom-1.5 after:h-0.5 after:rounded-full after:transition-colors after:duration-150 lg:after:inset-x-3.5",
                        isActive
                          ? "text-primary after:bg-primary"
                          : "text-muted hover:bg-background hover:text-foreground after:bg-transparent",
                        FOCUS_RING,
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="hidden items-center gap-2 md:flex lg:gap-3">
            <button
              type="button"
              onClick={() => setLocationOpen(true)}
              aria-label="Select store location"
              className={cn(
                "inline-flex min-h-11 w-11 cursor-pointer items-center justify-center gap-2 rounded-xl border border-border bg-background/60 text-foreground transition-colors duration-150 hover:border-border-strong hover:bg-background lg:w-auto lg:px-3.5",
                FOCUS_RING,
              )}
            >
              <MapPin className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <span className="hidden whitespace-nowrap text-sm font-medium lg:inline">
                Select store location
              </span>
              <ChevronDown
                className="hidden h-4 w-4 shrink-0 text-muted lg:block"
                aria-hidden="true"
              />
            </button>
            <Link
              href={ROUTES.storeProfile}
              title="Contact details will be added after verification"
              className={buttonVariants({ variant: "primary" })}
            >
              Contact / Enquiry
            </Link>
          </div>

          <div className="flex items-center gap-1 md:hidden">
            <button
              type="button"
              onClick={() => setLocationOpen(true)}
              aria-label="Select store location"
              className={cn(
                "inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl text-primary transition-colors duration-150 hover:bg-background",
                FOCUS_RING,
              )}
            >
              <MapPin className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              aria-controls={menuOpen ? "mobile-nav-drawer" : undefined}
              className={cn(
                "inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl text-foreground transition-colors duration-150 hover:bg-background",
                FOCUS_RING,
              )}
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </Container>
      </header>

      <PublicLocationDialog open={locationOpen} onClose={() => setLocationOpen(false)} />
      <MobileNavDrawer open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
