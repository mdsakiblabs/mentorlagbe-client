import { forwardRef } from "react";
import { cn } from "@/lib/utils";

const Input = forwardRef(function Input(
  { label, error, hint, icon: Icon, className, id, ...props },
  ref,
) {
  const inputId = id || props.name;

  return (
    <div className="w-full space-y-2">
      {label && (
        <label
          htmlFor={inputId}
          className="block text-sm font-semibold text-brand"
        >
          {label}
        </label>
      )}

      <div
        className={cn(
          "flex h-12 items-center gap-3 rounded-xl border bg-white px-4",
          "transition-all duration-200",
          "focus-within:border-brand focus-within:ring-2 focus-within:ring-brand/10",
          error ? "border-danger" : "border-border",
        )}
      >
        {Icon && <Icon size={18} className="shrink-0 text-muted" />}

        <input
          ref={ref}
          id={inputId}
          className={cn(
            "h-full w-full bg-transparent text-sm text-foreground outline-none",
            "placeholder:text-muted disabled:cursor-not-allowed disabled:opacity-50",
            className,
          )}
          aria-invalid={Boolean(error)}
          {...props}
        />
      </div>

      {error && (
        <p className="text-xs font-medium text-danger" role="alert">
          {error}
        </p>
      )}

      {!error && hint && <p className="text-xs text-secondary">{hint}</p>}
    </div>
  );
});

export default Input;
