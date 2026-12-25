"use client";

import { useMobileNav } from "@/components/shell/mobile-nav-provider";
import { NavList } from "@/components/shell/nav-list";

export function MobileNavDrawer() {
  const { open, closeDrawer } = useMobileNav();

  return (
    <>
      {open && (
        <div
          onClick={closeDrawer}
          aria-hidden
          className="wk-backdrop fixed inset-0 z-40"
        />
      )}
      {/* inert while closed: the drawer is only slid off screen, so without it
          every link inside would still take keyboard focus and be read out. */}
      <div
        id="mobile-nav"
        inert={!open}
        className={[
          // dvh, not vh: on phones 100vh is the height with the browser toolbars
          // hidden, so a vh-sized drawer runs under them and its last items
          // can never be scrolled into view. The bottom padding clears the
          // home indicator and leaves room under the final link.
          "fixed left-0 top-14 z-40 h-[calc(100dvh-3.5rem)] w-64 overflow-y-auto overscroll-contain",
          "pb-[calc(env(safe-area-inset-bottom)+2rem)]",
          "border-r border-wuko-border bg-wuko-bg",
          "transition-transform duration-200 ease-out motion-reduce:transition-none",
          open ? "translate-x-0" : "-translate-x-full",
        ].join(" ")}
      >
        <NavList label="Site menu" onNavigate={closeDrawer} />
      </div>
    </>
  );
}
