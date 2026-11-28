import { forwardRef } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const Select = forwardRef(function Select(
  {
    label,
    error,
    hint,
    options = [],
    placeholder = "Select an option",
    className,
    id,
    ...props
  },
  ref,
) {
  const selectId = id || props.name;

  return (
    <div className="w-full space-y-2">
      {label && (
        <label
          htmlFor={selectId}
          className="block text-sm font-semibold text-brand"
        >
          {label}
        </label>
      )}

      <div className="relative">
        <select
          ref={ref}
          id={selectId}
          defaultValue=""
          className={cn(
            "h-12 w-full appearance-none rounded-xl border bg-white px-4 pr-11",
            "text-sm text-foreground outline-none transition-all duration-200",
            "focus:border-brand focus:ring-2 focus:ring-brand/10",
            "disabled:cursor-not-allowed disabled:opacity-50",
            error ? "border-danger" : "border-border",
            className,
          )}
          aria-invalid={Boolean(error)}
          {...props}
        >
          <option value="" disabled>
            {placeholder}
          </option>

          {options.map((option) => (
            <option
              key={option.value}
              value={option.value}
              disabled={option.disabled}
            >
              {option.label}
            </option>
          ))}
        </select>

        <ChevronDown
          size={18}
          className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted"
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

export default Select;
