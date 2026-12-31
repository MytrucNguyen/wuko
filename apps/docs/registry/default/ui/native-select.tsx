import * as React from "react";
import { ChevronDown } from "lucide-react";
import { twMerge } from "tailwind-merge";

// twMerge lets a className passed by the consumer win over a conflicting
// default (p-2 beats the built-in p-5) instead of depending on CSS order.
function cn(...classes: Array<string | false | null | undefined>): string {
  return twMerge(classes.filter(Boolean).join(" "));
}

export type NativeSelectProps = React.SelectHTMLAttributes<HTMLSelectElement>;

// A styled native <select>. Prefer it over Select on touch-heavy forms: it
// uses the platform picker, works without JavaScript, and submits in a form
// with no extra wiring. className lands on the wrapper.
export const NativeSelect = React.forwardRef<
  HTMLSelectElement,
  NativeSelectProps
>(({ className, children, ...props }, ref) => (
  <div className={cn("relative w-full", className)}>
    <select
      ref={ref}
      className={cn(
        "h-10 w-full appearance-none rounded-md border border-wuko-text-muted bg-wuko-card pl-3 pr-9 text-sm text-wuko-heading outline-none transition-colors enabled:hover:border-wuko-heading",
        "focus-visible:border-wuko-accent focus-visible:ring-2 forced-colors:focus-visible:outline-2 forced-colors:focus-visible:outline-solid forced-colors:focus-visible:outline-[Highlight] focus-visible:ring-wuko-accent/30",
        "disabled:cursor-not-allowed disabled:opacity-50",
        "aria-invalid:border-wuko-danger-fg aria-invalid:focus-visible:ring-wuko-danger-fg/30",
      )}
      {...props}
    >
      {children}
    </select>
    <ChevronDown
      aria-hidden="true"
      className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-wuko-text-muted"
    />
  </div>
));
NativeSelect.displayName = "NativeSelect";
