"use client";

import { useId, useState } from "react";
import type { ChangeEvent, Ref } from "react";
import { Loader2, Search, X } from "lucide-react";
import { cn, FOCUS_RING } from "@/lib/utils";
import type { InputProps } from "@/components/ui/input";

export interface SearchInputProps
  extends Omit<
    InputProps,
    "leftIcon" | "rightSlot" | "type" | "value" | "defaultValue" | "ref"
  > {
  value?: string;
  defaultValue?: string;
  onClear?: () => void;
  isLoading?: boolean;
  ref?: Ref<HTMLInputElement>;
}

export function SearchInput({
  label,
  placeholder = "Search…",
  value,
  defaultValue,
  onChange,
  onClear,
  isLoading = false,
  error,
  helperText,
  containerClassName,
  className,
  id,
  "aria-label": ariaLabel,
  ref,
  ...rest
}: SearchInputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const describedBy = [rest["aria-describedby"], helperText ? `${inputId}-helper` : undefined, error ? `${inputId}-error` : undefined]
    .filter(Boolean)
    .join(" ");
  const isControlled = value !== undefined;
  const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue ?? "");
  const currentValue = isControlled ? value : uncontrolledValue;
  const showClear = currentValue.length > 0 && Boolean(onClear);

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    if (!isControlled) {
      setUncontrolledValue(event.target.value);
    }
    onChange?.(event);
  }

  function handleClear() {
    if (!isControlled) {
      setUncontrolledValue("");
    }
    onClear?.();
  }

  return (
    <div role="search" className={cn("w-full", containerClassName)}>
      {label ? (
        <label htmlFor={inputId} className="mb-1.5 block text-sm font-medium text-foreground">
          {label}
        </label>
      ) : null}
      <div className="relative flex items-center">
        <Search
          className="pointer-events-none absolute left-3.5 h-4 w-4 shrink-0 text-muted"
          aria-hidden="true"
        />
        <input
          {...rest}
          ref={ref}
          id={inputId}
          type="search"
          value={isControlled ? value : uncontrolledValue}
          onChange={handleChange}
          placeholder={placeholder}
          aria-label={label ? undefined : (ariaLabel ?? "Search")}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy || undefined}
          className={cn(
            "min-h-11 w-full min-w-0 rounded-xl border bg-surface py-2 pl-10 pr-10 text-sm text-foreground placeholder:text-muted/80 transition-colors duration-150 hover:border-border-strong disabled:cursor-not-allowed disabled:bg-background disabled:opacity-70",
            showClear && "pr-20",
            error ? "border-danger" : "border-border",
            FOCUS_RING,
            className,
          )}
        />
        <span className="absolute right-1.5 inline-flex items-center gap-0.5">
          {isLoading ? (
            <Loader2
              className="mr-2 h-4 w-4 animate-spin text-muted"
              aria-hidden="true"
            />
          ) : null}
          {showClear ? (
            <button
              type="button"
              onClick={handleClear}
              aria-label="Clear search"
              className={cn(
                "inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg text-muted transition-colors duration-150 hover:bg-background hover:text-foreground",
                FOCUS_RING,
              )}
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : null}
        </span>
      </div>
      {error ? (
        <p id={`${inputId}-error`} className="mt-1.5 text-xs font-medium text-danger" role="alert">
          {error}
        </p>
      ) : helperText ? (
        <p id={`${inputId}-helper`} className="mt-1.5 text-xs text-muted">
          {helperText}
        </p>
      ) : null}
    </div>
  );
}
