import { useId } from "react";
import type { ComponentPropsWithoutRef, ReactNode, Ref } from "react";
import { cn, FOCUS_RING } from "@/lib/utils";

export interface InputProps extends ComponentPropsWithoutRef<"input"> {
  label?: string;
  helperText?: string;
  error?: string;
  leftIcon?: ReactNode;
  rightSlot?: ReactNode;
  containerClassName?: string;
  ref?: Ref<HTMLInputElement>;
}

export function Input({
  label,
  helperText,
  error,
  leftIcon,
  rightSlot,
  containerClassName,
  className,
  id,
  required,
  ref,
  ...rest
}: InputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const helperId = helperText ? `${inputId}-helper` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;
  const describedBy = [rest["aria-describedby"], helperId, errorId]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={cn("flex w-full flex-col gap-1.5", containerClassName)}>
      {label ? (
        <label htmlFor={inputId} className="text-sm font-medium text-foreground">
          {label}
          {required ? (
            <span className="ml-0.5 text-danger" aria-hidden="true">
              *
            </span>
          ) : null}
        </label>
      ) : null}

      <div className="relative flex items-center">
        {leftIcon ? (
          <span
            className="pointer-events-none absolute left-3.5 inline-flex text-muted"
            aria-hidden="true"
          >
            {leftIcon}
          </span>
        ) : null}

        <input
          ref={ref}
          id={inputId}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy || undefined}
          className={cn(
            "min-h-11 w-full min-w-0 rounded-xl border bg-surface px-3.5 py-2 text-sm text-foreground placeholder:text-muted/80 transition-colors duration-150 disabled:cursor-not-allowed disabled:bg-background disabled:opacity-70",
            error ? "border-danger" : "border-border hover:border-border-strong",
            Boolean(leftIcon) && "pl-10",
            Boolean(rightSlot) && "pr-12",
            FOCUS_RING,
            className,
          )}
          {...rest}
        />

        {rightSlot ? (
          <span className="absolute right-1.5 inline-flex items-center">
            {rightSlot}
          </span>
        ) : null}
      </div>

      {error ? (
        <p id={errorId} className="text-xs font-medium text-danger">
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
