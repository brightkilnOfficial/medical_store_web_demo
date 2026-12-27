import { useId } from "react";
import type { ComponentPropsWithoutRef, Ref } from "react";
import { ChevronDown } from "lucide-react";
import { cn, FOCUS_RING } from "@/lib/utils";

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps
  extends Omit<ComponentPropsWithoutRef<"select">, "children"> {
  label?: string;
  helperText?: string;
  error?: string;
  options: readonly SelectOption[];
  placeholder?: string;
  containerClassName?: string;
  ref?: Ref<HTMLSelectElement>;
}

export function Select({
  label,
  helperText,
  error,
  options,
  placeholder,
  containerClassName,
  className,
  id,
  required,
  ref,
  ...rest
}: SelectProps) {
  const generatedId = useId();
  const selectId = id ?? generatedId;
  const helperId = helperText ? `${selectId}-helper` : undefined;
  const errorId = error ? `${selectId}-error` : undefined;
  const describedBy = [rest["aria-describedby"], helperId, errorId]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={cn("flex w-full flex-col gap-1.5", containerClassName)}>
      {label ? (
        <label htmlFor={selectId} className="text-sm font-medium text-foreground">
          {label}
          {required ? (
            <span className="ml-0.5 text-danger" aria-hidden="true">
              *
            </span>
          ) : null}
        </label>
      ) : null}

      <div className="relative flex items-center">
        <select
          ref={ref}
          id={selectId}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy || undefined}
          className={cn(
            "min-h-11 w-full min-w-0 cursor-pointer appearance-none rounded-xl border bg-surface py-2 pl-3.5 pr-10 text-sm text-foreground transition-colors duration-150 hover:border-border-strong disabled:cursor-not-allowed disabled:bg-background disabled:opacity-70",
            error ? "border-danger" : "border-border",
            FOCUS_RING,
            className,
          )}
          {...rest}
        >
          {placeholder ? (
            <option value="" disabled>
              {placeholder}
            </option>
          ) : null}
          {options.map((option) => (
            <option key={option.value} value={option.value} disabled={option.disabled}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown
          className="pointer-events-none absolute right-3.5 h-4 w-4 shrink-0 text-muted"
          aria-hidden="true"
        />
      </div>

      {error ? (
        <p id={errorId} className="text-xs font-medium text-danger" role="alert">
          {error}
        </p>
      ) : helperText ? (
        <p id={helperId} className="text-xs text-muted">
          {helperText}
        </p>
      ) : null}
    </div>
  );
}
