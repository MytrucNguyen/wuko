"use client";

import * as React from "react";
import * as SliderPrimitive from "@radix-ui/react-slider";
import { twMerge } from "tailwind-merge";

// twMerge lets a className passed by the consumer win over a conflicting
// default (p-2 beats the built-in p-5) instead of depending on CSS order.
function cn(...classes: Array<string | false | null | undefined>): string {
  return twMerge(classes.filter(Boolean).join(" "));
}

export interface SliderProps
  extends React.ComponentPropsWithoutRef<typeof SliderPrimitive.Root> {
  /**
   * Accessible name for each thumb, in order. Pass one string for a single
   * thumb, or one per thumb for a range (["Minimum", "Maximum"]).
   */
  thumbLabels?: string[];
}

// value / defaultValue are arrays: one number for a single thumb, two for a
// range. Every thumb needs a name, via thumbLabels or aria-label on the root.
export const Slider = React.forwardRef<
  React.ElementRef<typeof SliderPrimitive.Root>,
  SliderProps
>(({ className, thumbLabels, "aria-label": ariaLabel, ...props }, ref) => {
  const thumbCount = (props.value ?? props.defaultValue ?? [0]).length;
  return (
    <SliderPrimitive.Root
      ref={ref}
      className={cn(
        "relative flex w-full touch-none select-none items-center data-[disabled]:opacity-50 data-[orientation=vertical]:h-full data-[orientation=vertical]:w-auto data-[orientation=vertical]:flex-col",
        className,
      )}
      {...props}
    >
      <SliderPrimitive.Track className="relative h-1.5 w-full grow overflow-hidden rounded-full bg-wuko-border forced-colors:border forced-colors:border-[CanvasText] data-[orientation=vertical]:h-full data-[orientation=vertical]:w-1.5">
        <SliderPrimitive.Range className="absolute h-full bg-wuko-accent forced-colors:bg-[Highlight] data-[orientation=vertical]:w-full" />
      </SliderPrimitive.Track>
      {Array.from({ length: thumbCount }, (_, index) => (
        <SliderPrimitive.Thumb
          key={index}
          aria-label={thumbLabels?.[index] ?? ariaLabel}
          className="block size-4 rounded-full border-2 border-wuko-accent bg-wuko-card shadow transition-[color,box-shadow] hover:ring-4 hover:ring-wuko-accent/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wuko-accent disabled:pointer-events-none"
        />
      ))}
    </SliderPrimitive.Root>
  );
});
Slider.displayName = "Slider";
