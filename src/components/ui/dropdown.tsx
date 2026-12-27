"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { KeyboardEvent, ReactNode } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { cn, FOCUS_RING } from "@/lib/utils";

export interface DropdownItem {
  id: string;
  label: string;
  onSelect?: () => void;
  href?: string;
  icon?: ReactNode;
  disabled?: boolean;
  dividerBefore?: boolean;
}

export interface DropdownProps {
  label: string;
  items: readonly DropdownItem[];
  align?: "start" | "end";
  className?: string;
}

export function Dropdown({
  label,
  items,
  align = "start",
  className,
}: DropdownProps) {
  const menuId = useId();
  const [isOpen, setIsOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const itemRefs = useRef<Array<HTMLElement | null>>([]);

  const enabledIndexes = items
    .map((item, index) => (item.disabled ? -1 : index))
    .filter((index) => index !== -1);

  function focusItem(index: number) {
    itemRefs.current[index]?.focus();
  }

  function openMenu(focusIndex?: number) {
    setIsOpen(true);
    const target = focusIndex ?? enabledIndexes[0];
    if (target !== undefined) {
      requestAnimationFrame(() => focusItem(target));
    }
  }

  function closeMenu(restoreFocus = false) {
    setIsOpen(false);
    if (restoreFocus) {
      triggerRef.current?.focus();
    }
  }

  useEffect(() => {
    if (!isOpen) return;

    function handlePointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [isOpen]);

  function handleTriggerKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      openMenu(enabledIndexes[0]);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      openMenu(enabledIndexes[enabledIndexes.length - 1]);
    } else if (event.key === "Escape" && isOpen) {
      event.preventDefault();
      closeMenu();
    }
  }

  function handleMenuKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const currentIndex = itemRefs.current.findIndex(
      (element) => element === document.activeElement,
    );

    if (event.key === "Escape") {
      event.preventDefault();
      closeMenu(true);
    } else if (event.key === "Tab") {
      closeMenu();
    } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (enabledIndexes.length === 0) return;
      const position = enabledIndexes.indexOf(currentIndex);
      const step = event.key === "ArrowDown" ? 1 : -1;
      const nextPosition =
        (position + step + enabledIndexes.length) % enabledIndexes.length;
      focusItem(enabledIndexes[nextPosition]);
    } else if (event.key === "Home" && enabledIndexes.length > 0) {
      event.preventDefault();
      focusItem(enabledIndexes[0]);
    } else if (event.key === "End" && enabledIndexes.length > 0) {
      event.preventDefault();
      focusItem(enabledIndexes[enabledIndexes.length - 1]);
    }
  }

  return (
    <div ref={rootRef} className={cn("relative inline-block", className)}>
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-controls={menuId}
        onClick={() => (isOpen ? closeMenu() : openMenu())}
        onKeyDown={handleTriggerKeyDown}
        className={cn(
          "inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border border-border-strong bg-surface px-4 text-sm font-semibold text-foreground transition-colors duration-150 hover:border-primary hover:text-primary",
          FOCUS_RING,
        )}
      >
        <span className="min-w-0 truncate">{label}</span>
        <ChevronDown
          className={cn(
            "h-4 w-4 shrink-0 transition-transform duration-150",
            isOpen && "rotate-180",
          )}
          aria-hidden="true"
        />
      </button>

      {isOpen ? (
        <div
          id={menuId}
          role="menu"
          aria-label={label}
          onKeyDown={handleMenuKeyDown}
          className={cn(
            "absolute z-40 mt-2 flex min-w-56 max-w-[min(20rem,calc(100vw-2rem))] flex-col rounded-xl border border-border bg-surface p-1.5 shadow-card",
            align === "end" ? "right-0" : "left-0",
          )}
        >
          {items.map((item, index) => {
            const itemClasses = cn(
              "flex min-h-11 w-full cursor-pointer items-center gap-2 rounded-lg px-3 text-left text-sm text-foreground transition-colors duration-150 hover:bg-background focus-visible:bg-background disabled:cursor-not-allowed disabled:opacity-50",
              FOCUS_RING,
              item.dividerBefore && "mt-1 border-t border-border pt-1",
            );

            const content = (
              <>
                {item.icon ? (
                  <span className="inline-flex shrink-0 text-muted" aria-hidden="true">
                    {item.icon}
                  </span>
                ) : null}
                <span className="min-w-0 truncate">{item.label}</span>
              </>
            );

            if (item.href) {
              return (
                <Link
                  key={item.id}
                  ref={(element) => {
                    itemRefs.current[index] = element;
                  }}
                  href={item.href}
                  role="menuitem"
                  tabIndex={-1}
                  className={itemClasses}
                  onClick={() => {
                    item.onSelect?.();
                    closeMenu();
                  }}
                >
                  {content}
                </Link>
              );
            }

            return (
              <button
                key={item.id}
                ref={(element) => {
                  itemRefs.current[index] = element;
                }}
                type="button"
                role="menuitem"
                tabIndex={-1}
                disabled={item.disabled}
                className={itemClasses}
                onClick={() => {
                  item.onSelect?.();
                  closeMenu(true);
                }}
              >
                {content}
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
