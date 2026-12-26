import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { twMerge } from "tailwind-merge";

// twMerge lets a className passed by the consumer win over a conflicting
// default (p-2 beats the built-in p-5) instead of depending on CSS order.
function cn(...classes: Array<string | false | null | undefined>): string {
  return twMerge(classes.filter(Boolean).join(" "));
}

// A vertical navigation column. It is layout only: place it beside your
// content on wide screens, and put the same SidebarSection tree inside a
// Sheet for small screens. Sidebar renders the <nav> landmark.
export const Sidebar = React.forwardRef<
  HTMLElement,
  React.ComponentPropsWithoutRef<"nav">
>(({ className, "aria-label": ariaLabel = "Sidebar", ...props }, ref) => (
  <nav
    ref={ref}
    aria-label={ariaLabel}
    className={cn(
      "flex h-full w-64 shrink-0 flex-col gap-6 overflow-y-auto border-r border-wuko-border bg-wuko-bg px-3 py-5",
      className,
    )}
    {...props}
  />
));
Sidebar.displayName = "Sidebar";

export interface SidebarSectionProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Small uppercase heading above the links. */
  title?: React.ReactNode;
}

// A titled group of links. Renders the links as a list.
export const SidebarSection = React.forwardRef<
  HTMLDivElement,
  SidebarSectionProps
>(({ title, className, children, ...props }, ref) => (
  <div ref={ref} className={cn("flex flex-col gap-1", className)} {...props}>
    {title && (
      <div className="px-3 pb-1 text-[11px] font-semibold uppercase tracking-wider text-wuko-text-muted">
        {title}
      </div>
    )}
    <ul className="flex flex-col gap-0.5">
      {React.Children.map(children, (child) =>
        child === null || child === undefined || child === false ? null : (
          <li>{child}</li>
        ),
      )}
    </ul>
  </div>
));
SidebarSection.displayName = "SidebarSection";

export interface SidebarLinkProps extends React.ComponentPropsWithoutRef<"a"> {
  /** Marks the current page: sets aria-current="page" and the active style. */
  active?: boolean;
  /** Decorative icon before the label. */
  icon?: React.ReactNode;
  /** Render the child element (e.g. a router Link) instead of an <a>. */
  asChild?: boolean;
}

export const SidebarLink = React.forwardRef<HTMLAnchorElement, SidebarLinkProps>(
  ({ active = false, icon, asChild = false, className, children, ...props }, ref) => {
    const classes = cn(
      "flex items-center gap-2.5 rounded-md px-3 py-1.5 text-sm text-wuko-text transition-colors hover:bg-wuko-border/60 hover:text-wuko-heading",
      "aria-[current=page]:bg-wuko-accent/10 aria-[current=page]:font-medium forced-colors:aria-[current=page]:outline-2 forced-colors:aria-[current=page]:-outline-offset-2 forced-colors:aria-[current=page]:outline-[Highlight] aria-[current=page]:text-wuko-accent",
      "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wuko-accent",
      className,
    );
    if (asChild) {
      return (
        <Slot
          ref={ref}
          aria-current={active ? "page" : undefined}
          className={classes}
          {...props}
        >
          {children}
        </Slot>
      );
    }
    return (
      <a
        ref={ref}
        aria-current={active ? "page" : undefined}
        className={classes}
        {...props}
      >
        {icon && (
          <span aria-hidden="true" className="flex shrink-0 [&>svg]:size-4">
            {icon}
          </span>
        )}
        {children}
      </a>
    );
  },
);
SidebarLink.displayName = "SidebarLink";
