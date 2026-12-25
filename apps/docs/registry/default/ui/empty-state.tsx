import * as React from "react";
import { twMerge } from "tailwind-merge";

// twMerge lets a className passed by the consumer win over a conflicting
// default (p-2 beats the built-in p-5) instead of depending on CSS order.
function cn(...classes: Array<string | false | null | undefined>): string {
  return twMerge(classes.filter(Boolean).join(" "));
}

export interface EmptyStateProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Decorative icon shown above the title. */
  icon?: React.ReactNode;
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Actions (usually one Button), rendered below the description. */
  children?: React.ReactNode;
}

// What to show when a list, table or search has nothing in it: say what is
// empty, why, and offer the one action that fixes it.
export const EmptyState = React.forwardRef<HTMLDivElement, EmptyStateProps>(
  ({ icon, title, description, children, className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "flex w-full flex-col items-center justify-center rounded-lg border border-dashed border-wuko-border px-6 py-10 text-center",
        className,
      )}
      {...props}
    >
      {icon && (
        <div
          aria-hidden="true"
          className="mb-3 flex size-10 items-center justify-center rounded-full bg-wuko-border/40 text-wuko-text-muted [&>svg]:size-5"
        >
          {icon}
        </div>
      )}
      <div className="text-sm font-semibold text-wuko-heading">{title}</div>
      {description && (
        <p className="mt-1 max-w-sm text-[13px] leading-relaxed text-wuko-text">
          {description}
        </p>
      )}
      {children && (
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
          {children}
        </div>
      )}
    </div>
  ),
);
EmptyState.displayName = "EmptyState";
