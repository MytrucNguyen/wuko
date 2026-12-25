"use client";

import * as React from "react";
import * as ProgressPrimitive from "@radix-ui/react-progress";
import { twMerge } from "tailwind-merge";

// twMerge lets a className passed by the consumer win over a conflicting
// default (p-2 beats the built-in p-5) instead of depending on CSS order.
function cn(...classes: Array<string | false | null | undefined>): string {
  return twMerge(classes.filter(Boolean).join(" "));
}

export type ProgressSize = "sm" | "md";

export interface ProgressProps
  extends React.ComponentPropsWithoutRef<typeof ProgressPrimitive.Root> {
  size?: ProgressSize;
}

// value is 0..max (max defaults to 100). Omit value, or pass null, for an
// indeterminate bar: the indicator pulses at full width and Radix drops
// aria-valuenow so assistive tech reports it as busy rather than 0%.
export const Progress = React.forwardRef<
  React.ElementRef<typeof ProgressPrimitive.Root>,
  ProgressProps
>(({ className, value, max = 100, size = "md", ...props }, ref) => {
  const indeterminate = value === null || value === undefined;
  const percent = indeterminate
    ? 100
    : Math.min(100, Math.max(0, (value / max) * 100));
  return (
    <ProgressPrimitive.Root
      ref={ref}
      value={indeterminate ? null : value}
      max={max}
      className={cn(
        "relative w-full overflow-hidden rounded-full bg-wuko-border forced-colors:border forced-colors:border-[CanvasText]",
        size === "sm" ? "h-1" : "h-2",
        className,
      )}
      {...props}
    >
      <ProgressPrimitive.Indicator
        className={cn(
          "h-full rounded-full bg-wuko-accent forced-colors:bg-[Highlight] transition-[width] motion-reduce:transition-none duration-300 ease-out",
          indeterminate && "animate-pulse motion-reduce:animate-none",
        )}
        style={{ width: `${percent}%` }}
      />
    </ProgressPrimitive.Root>
  );
});
Progress.displayName = "Progress";
