import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { twMerge } from "tailwind-merge";

// twMerge lets a className passed by the consumer win over a conflicting
// default (p-2 beats the built-in p-5) instead of depending on CSS order.
function cn(...classes: Array<string | false | null | undefined>): string {
  return twMerge(classes.filter(Boolean).join(" "));
}

// The bar across the top of an app. Compose it from NavbarBrand, NavbarNav
// (links) and NavbarActions (buttons, avatar). It renders a <header>;
// NavbarNav renders the <nav> landmark.
export const Navbar = React.forwardRef<
  HTMLElement,
  React.ComponentPropsWithoutRef<"header">
>(({ className, ...props }, ref) => (
  <header
    ref={ref}
    className={cn(
      "sticky top-0 z-30 flex h-14 w-full items-center gap-4 border-b border-wuko-border bg-wuko-bg/90 px-4 backdrop-blur",
      className,
    )}
    {...props}
  />
));
Navbar.displayName = "Navbar";

export const NavbarBrand = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<"div">
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "flex shrink-0 items-center gap-2 text-base font-bold text-wuko-heading",
      className,
    )}
    {...props}
  />
));
NavbarBrand.displayName = "NavbarBrand";

export const NavbarNav = React.forwardRef<
  HTMLElement,
  React.ComponentPropsWithoutRef<"nav">
>(({ className, "aria-label": ariaLabel = "Main", ...props }, ref) => (
  <nav
    ref={ref}
    aria-label={ariaLabel}
    className={cn("hidden min-w-0 flex-1 items-center gap-1 md:flex", className)}
    {...props}
  />
));
NavbarNav.displayName = "NavbarNav";

export interface NavbarLinkProps extends React.ComponentPropsWithoutRef<"a"> {
  /** Marks the current page: sets aria-current="page" and the active style. */
  active?: boolean;
  /** Render the child element (e.g. a router Link) instead of an <a>. */
  asChild?: boolean;
}

export const NavbarLink = React.forwardRef<HTMLAnchorElement, NavbarLinkProps>(
  ({ active = false, asChild = false, className, ...props }, ref) => {
    const Comp = asChild ? Slot : "a";
    return (
      <Comp
        ref={ref}
        aria-current={active ? "page" : undefined}
        className={cn(
          "rounded-md px-3 py-1.5 text-sm font-medium text-wuko-text transition-colors hover:bg-wuko-border/60 hover:text-wuko-heading aria-[current=page]:text-wuko-accent forced-colors:aria-[current=page]:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wuko-accent",
          className,
        )}
        {...props}
      />
    );
  },
);
NavbarLink.displayName = "NavbarLink";

export const NavbarActions = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<"div">
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "ml-auto flex shrink-0 items-center gap-2",
      className,
    )}
    {...props}
  />
));
NavbarActions.displayName = "NavbarActions";
