"use client";

import { useId, useState } from "react";
import type { ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { cn, FOCUS_RING } from "@/lib/utils";

export interface AccordionItem {
  id: string;
  question: string;
  answer: ReactNode;
}

interface AccordionProps {
  items: readonly AccordionItem[];
  className?: string;
}

/** Accessible single-open accordion for FAQ content. */
export function Accordion({ items, className }: AccordionProps) {
  const baseId = useId();
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <div className={cn("divide-y divide-border rounded-card border border-border bg-surface", className)}>
      {items.map((item) => {
        const isOpen = openId === item.id;
        const buttonId = `${baseId}-${item.id}-button`;
        const panelId = `${baseId}-${item.id}-panel`;

        return (
          <div key={item.id}>
            <h3>
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className={cn(
                  "flex min-h-11 w-full cursor-pointer items-start justify-between gap-4 px-4 py-4 text-left sm:px-5",
                  "text-sm font-medium text-foreground transition-colors duration-150 hover:bg-background/70",
                  FOCUS_RING,
                )}
              >
                <span className="min-w-0 pt-0.5">{item.question}</span>
                <ChevronDown
                  className={cn(
                    "mt-0.5 h-5 w-5 shrink-0 text-muted transition-transform duration-150",
                    isOpen && "rotate-180",
                  )}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className={isOpen ? "px-4 pb-4 sm:px-5 sm:pb-5" : undefined}
            >
              {isOpen ? (
                <div className="pr-8 text-sm leading-relaxed text-muted">{item.answer}</div>
              ) : null}
            </div>
          </div>
        );
      })}
    </div>
  );
}
