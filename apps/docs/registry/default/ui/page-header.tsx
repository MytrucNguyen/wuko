import * as React from "react";
import { twMerge } from "tailwind-merge";

// twMerge lets a className passed by the consumer win over a conflicting
// default (p-2 beats the built-in p-5) instead of depending on CSS order.
function cn(...classes: Array<string | false | null | undefined>): string {
  return twMerge(classes.filter(Boolean).join(" "));
}

export interface PageHeaderProps
  extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Shown above the title: usually a Breadcrumb or a back link. */
  eyebrow?: React.ReactNode;
  /** Right-aligned actions, usually Buttons. */
  actions?: React.ReactNode;
  /** Heading level for the title. Use "h1" once per page. */
  as?: "h1" | "h2";
}

// The title block at the top of a page: title, description, and the page's
// primary actions. On small screens the actions drop below the text.
export const PageHeader = React.forwardRef<HTMLElement, PageHeaderProps>(
  (
    { title, description, eyebrow, actions, as: Heading = "h1", className, ...props },
    ref,
  ) => (
    <header
      ref={ref}
      className={cn(
        "flex flex-col gap-4 border-b border-wuko-border pb-5 sm:flex-row sm:items-end sm:justify-between",
        className,
      )}
      {...props}
    >
      <div className="min-w-0">
        {eyebrow && <div className="mb-2">{eyebrow}</div>}
        <Heading className="text-2xl font-bold tracking-tight text-wuko-heading">
          {title}
        </Heading>
        {description && (
          <p className="mt-1 text-sm leading-relaxed text-wuko-text">
            {description}
          </p>
        )}
      </div>
      {actions && (
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          {actions}
        </div>
      )}
    </header>
  ),
);
PageHeader.displayName = "PageHeader";
