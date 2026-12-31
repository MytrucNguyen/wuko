"use client";

import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { twMerge } from "tailwind-merge";

// twMerge lets a className passed by the consumer win over a conflicting
// default (p-2 beats the built-in p-5) instead of depending on CSS order.
function cn(...classes: Array<string | false | null | undefined>): string {
  return twMerge(classes.filter(Boolean).join(" "));
}

export const Sheet = DialogPrimitive.Root;
export const SheetTrigger = DialogPrimitive.Trigger;
export const SheetClose = DialogPrimitive.Close;

export type SheetSide = "left" | "right" | "top" | "bottom";

const sideClasses: Record<SheetSide, string> = {
  left: "inset-y-0 left-0 h-full w-[85vw] max-w-sm border-r data-[state=open]:slide-in-from-left data-[state=closed]:slide-out-to-left",
  right:
    "inset-y-0 right-0 h-full w-[85vw] max-w-sm border-l data-[state=open]:slide-in-from-right data-[state=closed]:slide-out-to-right",
  top: "inset-x-0 top-0 max-h-[85dvh] w-full border-b data-[state=open]:slide-in-from-top data-[state=closed]:slide-out-to-top",
  bottom:
    "inset-x-0 bottom-0 max-h-[85dvh] w-full border-t data-[state=open]:slide-in-from-bottom data-[state=closed]:slide-out-to-bottom",
};

export interface SheetContentProps
  extends React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content> {
  side?: SheetSide;
  /** Render the top-right close button. Default true. */
  showClose?: boolean;
  /** Accessible name for the close button. */
  closeLabel?: string;
}

// Radix sends focus back to the trigger when an overlay closes. A controlled
// overlay with no trigger (open/onOpenChange only) has nothing to send it to,
// and focus falls to the top of the page. OpenerCapture notes what had focus
// as the overlay opens, and useReturnFocus sends focus back there on close.
//
// The note is taken while rendering, as the first child of the content: by the
// time an effect runs, an autoFocus field inside may already hold focus.
function OpenerCapture({
  openerRef,
}: {
  openerRef: React.MutableRefObject<HTMLElement | null>;
}) {
  const [opener] = React.useState<HTMLElement | null>(() =>
    typeof document !== "undefined" &&
    document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null,
  );
  React.useLayoutEffect(() => {
    openerRef.current = opener;
  }, [openerRef, opener]);
  return null;
}

function useReturnFocus<E extends Event>(onCloseAutoFocus?: (event: E) => void) {
  const openerRef = React.useRef<HTMLElement | null>(null);
  return {
    openerRef,
    onCloseAutoFocus: (event: E) => {
      onCloseAutoFocus?.(event);
      const target = openerRef.current;
      if (
        !event.defaultPrevented &&
        target &&
        target.isConnected &&
        target !== document.body
      ) {
        event.preventDefault();
        target.focus();
      }
    },
  };
}


// A panel that slides in from a screen edge. Same focus trap, ESC and
// overlay-click behaviour as Dialog; use it for navigation, filters and
// detail views that should keep the page visible behind them.
export const SheetContent = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Content>,
  SheetContentProps
>(
  (
    {
      side = "right",
      showClose = true,
      closeLabel = "Close",
      className,
      children,
      onCloseAutoFocus,
      ...props
    },
    ref,
  ) => {
    const { openerRef, onCloseAutoFocus: returnFocus } =
      useReturnFocus(onCloseAutoFocus);
    return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay
        className={cn(
          "fixed inset-0 z-50 backdrop-blur-sm",
          "bg-wuko-overlay",
          "motion-reduce:animate-none! data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
        )}
      />
      <DialogPrimitive.Content
        ref={ref}
        onCloseAutoFocus={returnFocus}
        className={cn(
          "fixed z-50 flex flex-col border-wuko-border bg-wuko-bg shadow-2xl focus:outline-none",
          "motion-reduce:animate-none! data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=open]:duration-200 data-[state=closed]:duration-150",
          sideClasses[side],
          className,
        )}
        {...props}
      >
        <OpenerCapture openerRef={openerRef} />
        {children}
        {showClose && (
          <DialogPrimitive.Close
            aria-label={closeLabel}
            className={cn(
              "absolute right-3 top-3 inline-flex size-7 items-center justify-center rounded text-wuko-text-muted transition-colors hover:bg-wuko-border/60 hover:text-wuko-heading",
              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wuko-accent",
            )}
          >
            <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
          </DialogPrimitive.Close>
        )}
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
    );
  },
);
SheetContent.displayName = "SheetContent";

export const SheetHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "flex shrink-0 flex-col gap-1 border-b border-wuko-border py-4 pl-5 pr-12",
      className,
    )}
    {...props}
  />
));
SheetHeader.displayName = "SheetHeader";

export const SheetBody = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "min-h-0 flex-1 overflow-y-auto px-5 py-4 text-sm text-wuko-text",
      className,
    )}
    {...props}
  />
));
SheetBody.displayName = "SheetBody";

export const SheetFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "flex shrink-0 justify-end gap-2 border-t border-wuko-border px-5 py-3",
      className,
    )}
    {...props}
  />
));
SheetFooter.displayName = "SheetFooter";

export const SheetTitle = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Title
    ref={ref}
    className={cn("text-base font-semibold text-wuko-heading", className)}
    {...props}
  />
));
SheetTitle.displayName = "SheetTitle";

export const SheetDescription = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Description>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Description
    ref={ref}
    className={cn("text-sm text-wuko-text", className)}
    {...props}
  />
));
SheetDescription.displayName = "SheetDescription";
