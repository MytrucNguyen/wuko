"use client";

import * as React from "react";
import * as RadioGroupPrimitive from "@radix-ui/react-radio-group";
import { twMerge } from "tailwind-merge";

// twMerge lets a className passed by the consumer win over a conflicting
// default (p-2 beats the built-in p-5) instead of depending on CSS order.
function cn(...classes: Array<string | false | null | undefined>): string {
  return twMerge(classes.filter(Boolean).join(" "));
}

// A radio group where each option is a whole card: pick one plan, one
// shipping speed. Same keyboard behaviour as RadioGroup. Name the group with
// aria-label; each card's content is its accessible name.
export const RadioCards = React.forwardRef<
  React.ElementRef<typeof RadioGroupPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Root>
>(({ className, ...props }, ref) => (
  <RadioGroupPrimitive.Root
    ref={ref}
    className={cn(
      "grid gap-3 sm:grid-cols-[repeat(auto-fit,minmax(10rem,1fr))]",
      className,
    )}
    {...props}
  />
));
RadioCards.displayName = "RadioCards";

export const RadioCardsItem = React.forwardRef<
  React.ElementRef<typeof RadioGroupPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Item>
>(({ className, ...props }, ref) => (
  <RadioGroupPrimitive.Item
    ref={ref}
    className={cn(
      "relative flex cursor-pointer flex-col gap-1 rounded-lg border border-wuko-border bg-wuko-card p-4 text-left text-sm text-wuko-text transition-colors hover:border-wuko-text-muted forced-colors:data-[state=checked]:outline-2 forced-colors:data-[state=checked]:-outline-offset-2 forced-colors:data-[state=checked]:outline-[Highlight] data-[state=checked]:border-wuko-accent data-[state=checked]:bg-wuko-accent/10 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wuko-accent",
      className,
    )}
    {...props}
  />
));
RadioCardsItem.displayName = "RadioCardsItem";
