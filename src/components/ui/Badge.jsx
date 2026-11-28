import { cn } from "@/lib/utils";

const variants = {
  default: "bg-surface-muted text-secondary",
  success: "bg-success-bg text-success",
  warning: "bg-warning-bg text-warning",
  danger: "bg-danger-bg text-danger",
  info: "bg-info-bg text-info",
  accent: "bg-accent/30 text-brand",
  dark: "bg-brand text-white",
};

export default function Badge({
  children,
  variant = "default",
  className,
  ...props
}) {
  return (
    <span
      className={cn(
        "inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1",
        "text-xs font-semibold leading-5",
        variants[variant],
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}
