import * as React from "react";
import { twMerge } from "tailwind-merge";

// twMerge lets a className passed by the consumer win over a conflicting
// default (p-2 beats the built-in p-5) instead of depending on CSS order.
function cn(...classes: Array<string | false | null | undefined>): string {
  return twMerge(classes.filter(Boolean).join(" "));
}

// A keyboard key. Renders a real <kbd>, so it is announced as keyboard input.
export const Kbd = React.forwardRef<
  HTMLElement,
  React.ComponentPropsWithoutRef<"kbd">
>(({ className, ...props }, ref) => (
  <kbd
    ref={ref}
    className={cn(
      "inline-flex h-5 min-w-5 items-center justify-center rounded border border-wuko-border bg-wuko-card px-1.5 font-mono text-[11px] font-medium text-wuko-text",
      className,
    )}
    {...props}
  />
));
Kbd.displayName = "Kbd";
