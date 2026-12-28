"use client";

import { useId, useRef, useState } from "react";
import type { FocusEvent, FormEvent, KeyboardEvent } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SearchInput } from "@/components/ui/search-input";
import { ROUTES } from "@/lib/constants";
import { getDemoMedicineSuggestions } from "@/lib/demo-medicine-suggestions";
import { cn } from "@/lib/utils";

const EMPTY_QUERY_ERROR = "Enter a medicine name, brand, or salt composition to search.";

/** Controlled hero medicine search with keyboard-accessible demo suggestions. */
export function MedicineSearch() {
  const router = useRouter();
  const listboxId = useId();
  const inputRef = useRef<HTMLInputElement>(null);

  const [query, setQuery] = useState("");
  const [error, setError] = useState<string | undefined>();
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const suggestions = getDemoMedicineSuggestions(query);
  const hasListbox = isOpen && suggestions.length > 0;

  function navigateToSearch(value: string) {
    const trimmed = value.trim();
    if (!trimmed) {
      setError(EMPTY_QUERY_ERROR);
      setIsOpen(false);
      setActiveIndex(-1);
      inputRef.current?.focus();
      return;
    }

    setError(undefined);
    setIsOpen(false);
    setActiveIndex(-1);
    router.push(`${ROUTES.medicines}?q=${encodeURIComponent(trimmed)}`);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    navigateToSearch(query);
  }

  function selectSuggestion(value: string) {
    setQuery(value);
    navigateToSearch(value);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Escape") {
      if (isOpen) {
        event.preventDefault();
        setIsOpen(false);
        setActiveIndex(-1);
      }
      return;
    }

    if (event.key === "ArrowDown") {
      if (suggestions.length === 0) return;
      event.preventDefault();
      if (!isOpen) {
        setIsOpen(true);
        setActiveIndex(0);
        return;
      }
      setActiveIndex((current) => (current + 1) % suggestions.length);
      return;
    }

    if (event.key === "ArrowUp") {
      if (suggestions.length === 0) return;
      event.preventDefault();
      if (!isOpen) {
        setIsOpen(true);
        setActiveIndex(suggestions.length - 1);
        return;
      }
      setActiveIndex((current) => (current <= 0 ? suggestions.length - 1 : current - 1));
      return;
    }

    if (event.key === "Enter" && hasListbox && activeIndex >= 0 && suggestions[activeIndex]) {
      event.preventDefault();
      selectSuggestion(suggestions[activeIndex].label);
    }
  }

  function handleBlur(event: FocusEvent<HTMLDivElement>) {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setIsOpen(false);
      setActiveIndex(-1);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      role="search"
      aria-label="Search medicines"
      className="w-full min-w-0"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
        <div onBlur={handleBlur} className="relative min-w-0 flex-1 text-left">
          <SearchInput
            ref={inputRef}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setError(undefined);
              setActiveIndex(-1);
              setIsOpen(true);
            }}
            onClear={() => {
              setQuery("");
              setError(undefined);
              setActiveIndex(-1);
              setIsOpen(true);
              inputRef.current?.focus();
            }}
            onFocus={() => setIsOpen(true)}
            onKeyDown={handleKeyDown}
            placeholder="Search medicines, brands or salt composition..."
            aria-label="Search medicines, brands or salt composition"
            role="combobox"
            aria-expanded={hasListbox}
            aria-controls={hasListbox ? listboxId : undefined}
            aria-autocomplete="list"
            aria-activedescendant={
              hasListbox && activeIndex >= 0
                ? `${listboxId}-option-${activeIndex}`
                : undefined
            }
            autoComplete="off"
            spellCheck={false}
            error={error}
            className="min-h-13 rounded-xl bg-surface py-3 text-base! placeholder:text-muted/75 sm:min-h-14"
          />

          {isOpen ? (
            <div className="absolute left-0 right-0 top-full z-30 mt-2 overflow-hidden rounded-2xl border border-border bg-surface shadow-card">
              <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-b border-border bg-background/80 px-4 py-2.5">
                <span className="text-xs font-semibold text-foreground">
                  Sample suggestions
                </span>
                <span className="text-xs text-muted">Demo data only</span>
              </div>

              {suggestions.length > 0 ? (
                <ul
                  id={listboxId}
                  role="listbox"
                  aria-label="Sample medicine suggestions"
                  className="max-h-72 overflow-y-auto p-1.5"
                >
                  {suggestions.map((item, index) => (
                    <li
                      key={item.label}
                      id={`${listboxId}-option-${index}`}
                      role="option"
                      aria-selected={activeIndex === index}
                      onMouseEnter={() => setActiveIndex(index)}
                      onMouseDown={(event) => event.preventDefault()}
                      onClick={() => selectSuggestion(item.label)}
                      className={cn(
                        "flex cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors duration-150",
                        activeIndex === index
                          ? "bg-primary/10 text-foreground"
                          : "text-foreground hover:bg-background",
                      )}
                    >
                      <span className="inline-flex min-w-0 items-center gap-2.5">
                        <Search
                          className="h-4 w-4 shrink-0 text-muted"
                          aria-hidden="true"
                        />
                        <span className="truncate font-medium">{item.label}</span>
                      </span>
                      <span className="shrink-0 text-xs text-muted">
                        {item.category}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="px-4 py-3 text-sm text-muted">
                  No matching sample suggestions. Press Enter to search all medicines.
                </p>
              )}
            </div>
          ) : null}
        </div>

        <Button
          type="submit"
          size="lg"
          className="w-full shrink-0 sm:w-auto sm:min-h-14 sm:min-w-44"
        >
          Search Medicines
        </Button>
      </div>
    </form>
  );
}
