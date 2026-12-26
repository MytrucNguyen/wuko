"use client";

import * as React from "react";
import * as ToggleGroupPrimitive from "@radix-ui/react-toggle-group";
import { twMerge } from "tailwind-merge";

// twMerge lets a className passed by the consumer win over a conflicting
// default (p-2 beats the built-in p-5) instead of depending on CSS order.
function cn(...classes: Array<string | false | null | undefined>): string {
  return twMerge(classes.filter(Boolean).join(" "));
}

// A segmented control. type="single" behaves like a radio group (one view
// at a time); type="multiple" like a set of toggles (bold / italic).
// Icon-only items need an aria-label.
export const ToggleGroup = React.forwardRef<
  React.ElementRef<typeof ToggleGroupPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof ToggleGroupPrimitive.Root>
>(({ className, ...props }, ref) => (
  <ToggleGroupPrimitive.Root
    ref={ref}
    className={cn(
      "inline-flex items-center gap-1 rounded-lg border border-wuko-border bg-wuko-card p-1",
      className,
    )}
    {...props}
  />
));
ToggleGroup.displayName = "ToggleGroup";

export const ToggleGroupItem = React.forwardRef<
  React.ElementRef<typeof ToggleGroupPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof ToggleGroupPrimitive.Item>
>(({ className, ...props }, ref) => (
  <ToggleGroupPrimitive.Item
    ref={ref}
    className={cn(
      "inline-flex h-8 min-w-8 items-center justify-center gap-1.5 rounded-md px-3 text-sm font-medium text-wuko-text transition-colors hover:text-wuko-heading data-[state=off]:hover:bg-wuko-border/60 data-[state=on]:bg-wuko-accent data-[state=on]:text-wuko-on-accent forced-colors:data-[state=on]:outline-2 forced-colors:data-[state=on]:outline-solid forced-colors:data-[state=on]:-outline-offset-2 forced-colors:data-[state=on]:outline-[Highlight] disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wuko-accent",
      className,
    )}
    {...props}
  />
));
ToggleGroupItem.displayName = "ToggleGroupItem";
