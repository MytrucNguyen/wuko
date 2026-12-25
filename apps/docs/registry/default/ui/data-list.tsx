import * as React from "react";
import { twMerge } from "tailwind-merge";

// twMerge lets a className passed by the consumer win over a conflicting
// default (p-2 beats the built-in p-5) instead of depending on CSS order.
function cn(...classes: Array<string | false | null | undefined>): string {
  return twMerge(classes.filter(Boolean).join(" "));
}

// Label / value pairs (an order summary, a profile, metadata). Renders a
// real <dl>, so screen readers announce each value with its label.
export const DataList = React.forwardRef<
  HTMLDListElement,
  React.ComponentPropsWithoutRef<"dl">
>(({ className, ...props }, ref) => (
  <dl
    ref={ref}
    className={cn(
      "grid grid-cols-[minmax(6rem,auto)_1fr] gap-x-6 gap-y-3 text-sm",
      className,
    )}
    {...props}
  />
));
DataList.displayName = "DataList";

// One row. `display: contents` keeps label and value on the shared grid.
export const DataListItem = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<"div">
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "contents",
      className,
    )}
    {...props}
  />
));
DataListItem.displayName = "DataListItem";

export const DataListLabel = React.forwardRef<
  HTMLElement,
  React.ComponentPropsWithoutRef<"dt">
>(({ className, ...props }, ref) => (
  <dt
    ref={ref}
    className={cn(
      "text-wuko-text-muted",
      className,
    )}
    {...props}
  />
));
DataListLabel.displayName = "DataListLabel";

export const DataListValue = React.forwardRef<
  HTMLElement,
  React.ComponentPropsWithoutRef<"dd">
>(({ className, ...props }, ref) => (
  <dd
    ref={ref}
    className={cn(
      "min-w-0 text-wuko-heading",
      className,
    )}
    {...props}
  />
));
DataListValue.displayName = "DataListValue";
