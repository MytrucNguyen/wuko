import * as React from "react";
import { twMerge } from "tailwind-merge";

// twMerge lets a className passed by the consumer win over a conflicting
// default (p-2 beats the built-in p-5) instead of depending on CSS order.
function cn(...classes: Array<string | false | null | undefined>): string {
  return twMerge(classes.filter(Boolean).join(" "));
}

export type SpinnerSize = "sm" | "md" | "lg";

const sizeClasses: Record<SpinnerSize, string> = {
  sm: "size-3.5",
  md: "size-5",
  lg: "size-8",
};

export interface SpinnerProps
  extends Omit<React.SVGAttributes<SVGSVGElement>, "children"> {
  size?: SpinnerSize;
  /** Announced to screen readers. Pass "" when a visible label sits next to it. */
  label?: string;
}

// Inherits its color from the surrounding text (currentColor), so it can sit
// inside a Button, an Alert, or body copy without extra props.
export const Spinner = React.forwardRef<SVGSVGElement, SpinnerProps>(
  ({ size = "md", label = "Loading", className, ...props }, ref) => (
    <svg
      ref={ref}
      viewBox="0 0 24 24"
      fill="none"
      role={label ? "status" : undefined}
      aria-label={label || undefined}
      aria-hidden={label ? undefined : true}
      className={cn("animate-spin motion-reduce:[animation-duration:3s]", sizeClasses[size], className)}
      {...props}
    >
      <circle
        cx="12"
        cy="12"
        r="9"
        stroke="currentColor"
        strokeOpacity="0.25"
        strokeWidth="3"
      />
      <path
        d="M21 12a9 9 0 0 0-9-9"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  ),
);
Spinner.displayName = "Spinner";
