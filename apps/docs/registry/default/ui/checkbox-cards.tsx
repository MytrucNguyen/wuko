"use client";

import * as React from "react";
import * as CheckboxPrimitive from "@radix-ui/react-checkbox";
import { Check } from "lucide-react";
import { twMerge } from "tailwind-merge";

// twMerge lets a className passed by the consumer win over a conflicting
// default (p-2 beats the built-in p-5) instead of depending on CSS order.
function cn(...classes: Array<string | false | null | undefined>): string {
  return twMerge(classes.filter(Boolean).join(" "));
}

// A group of checkboxes where each option is a whole card: pick any number
// of add-ons. Each card is an independent checkbox with its own checked /
// onCheckedChange; the group only supplies layout and role="group".
export const CheckboxCards = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    role="group"
    className={cn(
      "grid gap-3 sm:grid-cols-[repeat(auto-fit,minmax(10rem,1fr))]",
      className,
    )}
    {...props}
  />
));
CheckboxCards.displayName = "CheckboxCards";

export const CheckboxCardsItem = React.forwardRef<
  React.ElementRef<typeof CheckboxPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root>
>(({ className, children, ...props }, ref) => (
  <CheckboxPrimitive.Root
    ref={ref}
    className={cn("relative flex cursor-pointer flex-col gap-1 rounded-lg border border-wuko-border bg-wuko-card p-4 text-left text-sm text-wuko-text transition-colors hover:border-wuko-text-muted forced-colors:data-[state=checked]:outline-2 forced-colors:data-[state=checked]:-outline-offset-2 forced-colors:data-[state=checked]:outline-[Highlight] data-[state=checked]:border-wuko-accent data-[state=checked]:bg-wuko-accent/10 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wuko-accent", "pr-10", className)}
    {...props}
  >
    {children}
    <CheckboxPrimitive.Indicator className="absolute right-3 top-3 flex size-5 items-center justify-center rounded-full bg-wuko-accent text-wuko-on-accent forced-colors:bg-[Highlight] forced-colors:text-[HighlightText]">
      <Check aria-hidden="true" className="size-3.5" strokeWidth={3} />
    </CheckboxPrimitive.Indicator>
  </CheckboxPrimitive.Root>
));
CheckboxCardsItem.displayName = "CheckboxCardsItem";
