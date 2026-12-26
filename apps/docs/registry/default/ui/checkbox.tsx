"use client";

import * as React from "react";
import * as CheckboxPrimitive from "@radix-ui/react-checkbox";
import { Check, Minus } from "lucide-react";
import { twMerge } from "tailwind-merge";

// twMerge lets a className passed by the consumer win over a conflicting
// default (p-2 beats the built-in p-5) instead of depending on CSS order.
function cn(...classes: Array<string | false | null | undefined>): string {
  return twMerge(classes.filter(Boolean).join(" "));
}

const Checkbox = React.forwardRef<
  React.ElementRef<typeof CheckboxPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root>
>(({ className, ...props }, ref) => (
  <CheckboxPrimitive.Root
    ref={ref}
    className={cn(
      "peer size-4 shrink-0 rounded-sm border border-wuko-text-muted bg-wuko-card transition-colors enabled:hover:border-wuko-heading enabled:hover:data-[state=checked]:bg-wuko-accent-hover enabled:hover:data-[state=checked]:border-wuko-accent-hover enabled:hover:data-[state=indeterminate]:bg-wuko-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wuko-accent disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:border-wuko-accent data-[state=checked]:bg-wuko-accent data-[state=checked]:text-wuko-on-accent forced-colors:data-[state=checked]:bg-[Highlight] forced-colors:data-[state=checked]:text-[HighlightText] forced-colors:data-[state=indeterminate]:bg-[Highlight] forced-colors:data-[state=indeterminate]:text-[HighlightText] data-[state=indeterminate]:border-wuko-accent data-[state=indeterminate]:bg-wuko-accent data-[state=indeterminate]:text-wuko-on-accent aria-invalid:border-wuko-danger-fg transition-colors",
      className,
    )}
    {...props}
  >
    <CheckboxPrimitive.Indicator
      className={cn("flex items-center justify-center text-current")}
    >
      {props.checked === "indeterminate" ? (
        <Minus className="size-3.5" strokeWidth={3} />
      ) : (
        <Check className="size-3.5" strokeWidth={3} />
      )}
    </CheckboxPrimitive.Indicator>
  </CheckboxPrimitive.Root>
));
Checkbox.displayName = CheckboxPrimitive.Root.displayName;

export { Checkbox };
