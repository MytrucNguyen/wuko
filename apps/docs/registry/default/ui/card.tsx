import * as React from "react";
import { twMerge } from "tailwind-merge";

// twMerge lets a className passed by the consumer win over a conflicting
// default (p-2 beats the built-in p-5) instead of depending on CSS order.
function cn(...classes: Array<string | false | null | undefined>): string {
  return twMerge(classes.filter(Boolean).join(" "));
}

export type CardProps = React.HTMLAttributes<HTMLDivElement>;

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, ...props }, ref) => {
    // Translucent over the page in dark; solid in light (/70 over #ffffff washes out).
    return (
      <div
        ref={ref}
        className={cn(
          "rounded-xl border border-wuko-border bg-wuko-card/70 p-5 [[data-theme=light]_&]:bg-wuko-card",
          className
        )}
        {...props}
      />
    );
  }
);
Card.displayName = "Card";
