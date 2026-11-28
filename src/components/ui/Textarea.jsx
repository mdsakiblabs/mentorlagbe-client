import { forwardRef } from "react";
import { cn } from "@/lib/utils";

const Textarea = forwardRef(function Textarea(
  { label, error, hint, className, id, rows = 4, ...props },
  ref,
) {
  const textareaId = id || props.name;

  return (
    <div className="w-full space-y-2">
      {label && (
        <label
          htmlFor={textareaId}
          className="block text-sm font-semibold text-brand"
        >
          {label}
        </label>
      )}

      <textarea
        ref={ref}
        id={textareaId}
        rows={rows}
        className={cn(
          "w-full resize-y rounded-xl border bg-white px-4 py-3",
          "text-sm leading-6 text-foreground outline-none",
          "placeholder:text-muted transition-all duration-200",
          "focus:border-brand focus:ring-2 focus:ring-brand/10",
          "disabled:cursor-not-allowed disabled:opacity-50",
          error ? "border-danger" : "border-border",
          className,
        )}
        aria-invalid={Boolean(error)}
        {...props}
      />

      {error && (
        <p className="text-xs font-medium text-danger" role="alert">
          {error}
        </p>
      )}

      {!error && hint && <p className="text-xs text-secondary">{hint}</p>}
    </div>
  );
});

export default Textarea;
