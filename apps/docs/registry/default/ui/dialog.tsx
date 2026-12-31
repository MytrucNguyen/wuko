"use client";

import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { twMerge } from "tailwind-merge";

// twMerge lets a className passed by the consumer win over a conflicting
// default (p-2 beats the built-in p-5) instead of depending on CSS order.
function cn(...classes: Array<string | false | null | undefined>): string {
  return twMerge(classes.filter(Boolean).join(" "));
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

// Composable dialog primitives. Modal is the one-prop-per-slot convenience
// built on these; reach for Dialog when you need a trigger, a custom header,
// a form that owns the footer, or anything Modal's props do not cover.
export const Dialog = DialogPrimitive.Root;
export const DialogTrigger = DialogPrimitive.Trigger;
export const DialogPortal = DialogPrimitive.Portal;
export const DialogClose = DialogPrimitive.Close;

export const DialogOverlay = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Overlay
    ref={ref}
    className={cn(
      "fixed inset-0 z-50 backdrop-blur-sm",
      "bg-wuko-overlay",
      "motion-reduce:animate-none! data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
      className,
    )}
    {...props}
  />
));
DialogOverlay.displayName = "DialogOverlay";

export interface DialogContentProps
  extends React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content> {
  /** Render the top-right close button. Default true. */
  showClose?: boolean;
  /** Accessible name for the close button. */
  closeLabel?: string;
}

// The panel never outgrows the viewport: it keeps a 1rem gutter on every
// side and is a flex column, so DialogBody scrolls while DialogHeader and
// DialogFooter stay pinned.
export const DialogContent = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Content>,
  DialogContentProps
>(
  (
    {
      className,
      children,
      showClose = true,
      closeLabel = "Close",
      onCloseAutoFocus,
      ...props
    },
    ref,
  ) => {
    const { openerRef, onCloseAutoFocus: returnFocus } =
      useReturnFocus(onCloseAutoFocus);
    return (
    <DialogPortal>
      <DialogOverlay />
      <DialogPrimitive.Content
        ref={ref}
        onCloseAutoFocus={returnFocus}
        className={cn(
          "fixed left-1/2 top-1/2 z-50 flex max-h-[calc(100dvh-2rem)] w-[calc(100vw-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 flex-col",
          "rounded-xl border border-wuko-border bg-wuko-card shadow-2xl",
          "focus:outline-none",
          "motion-reduce:animate-none! data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95",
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
    </DialogPortal>
    );
  },
);
DialogContent.displayName = "DialogContent";

export const DialogHeader = React.forwardRef<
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
DialogHeader.displayName = "DialogHeader";

export const DialogBody = React.forwardRef<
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
DialogBody.displayName = "DialogBody";

export const DialogFooter = React.forwardRef<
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
DialogFooter.displayName = "DialogFooter";

export const DialogTitle = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Title
    ref={ref}
    className={cn("text-base font-semibold text-wuko-heading", className)}
    {...props}
  />
));
DialogTitle.displayName = "DialogTitle";

export const DialogDescription = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Description>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Description
    ref={ref}
    className={cn("text-sm text-wuko-text", className)}
    {...props}
  />
));
DialogDescription.displayName = "DialogDescription";
