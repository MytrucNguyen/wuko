import * as React from "react";
import { twMerge } from "tailwind-merge";

// twMerge lets a className passed by the consumer win over a conflicting
// default (p-2 beats the built-in p-5) instead of depending on CSS order.
function cn(...classes: Array<string | false | null | undefined>): string {
  return twMerge(classes.filter(Boolean).join(" "));
}

// Joins an input with text or buttons on either side (a URL prefix, a
// currency, a unit, a "Copy" button). Put a bare <input> or a Button inside;
// the group draws the shared border and focus ring.
export const InputGroup = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<"div">
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "flex h-10 w-full items-stretch overflow-hidden rounded-md border border-wuko-text-muted bg-wuko-card text-sm transition-colors hover:border-wuko-heading focus-within:border-wuko-accent focus-within:ring-2 forced-colors:focus-within:outline-2 forced-colors:focus-within:outline-solid forced-colors:focus-within:outline-[Highlight] focus-within:ring-wuko-accent/30 has-[[aria-invalid=true]]:border-wuko-danger-fg",
      className,
    )}
    {...props}
  />
));
InputGroup.displayName = "InputGroup";

// Static text or an icon. Decorative unless you reference it from the input
// with aria-describedby.
export const InputGroupAddon = React.forwardRef<
  HTMLSpanElement,
  React.ComponentPropsWithoutRef<"span">
>(({ className, ...props }, ref) => (
  <span
    ref={ref}
    className={cn(
      "flex shrink-0 items-center gap-1.5 border-wuko-border bg-wuko-border/30 px-3 text-wuko-text first:border-r last:border-l [&>svg]:size-4",
      className,
    )}
    {...props}
  />
));
InputGroupAddon.displayName = "InputGroupAddon";

export const InputGroupInput = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, type = "text", ...props }, ref) => (
  <input
    ref={ref}
    type={type}
    className={cn(
      "min-w-0 flex-1 bg-transparent px-3 text-wuko-heading outline-none placeholder:text-wuko-text-muted disabled:cursor-not-allowed disabled:opacity-50",
      className,
    )}
    {...props}
  />
));
InputGroupInput.displayName = "InputGroupInput";
