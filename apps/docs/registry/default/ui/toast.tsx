"use client";

import * as React from "react";
import { Toaster as Sonner, toast } from "sonner";

export type ToasterProps = React.ComponentProps<typeof Sonner>;

// Render <Toaster /> once near the root of the app, then call toast() from
// anywhere: toast("Saved"), toast.success(...), toast.error(...),
// toast.promise(...). Built on Sonner; the surface, text and border read
// Wuko's role tokens, so toasts follow data-theme like everything else.
export function Toaster({ style, toastOptions, ...props }: ToasterProps) {
  return (
    <Sonner
      position="bottom-right"
      style={
        {
          "--normal-bg": "var(--wuko-card)",
          "--normal-text": "var(--wuko-heading)",
          "--normal-border": "var(--wuko-border)",
          "--border-radius": "0.5rem",
          ...style,
        } as React.CSSProperties
      }
      toastOptions={{
        ...toastOptions,
        classNames: {
          description: "!text-wuko-text",
          success: "[&_[data-icon]]:text-wuko-success-fg",
          warning: "[&_[data-icon]]:text-wuko-warning-fg",
          error: "[&_[data-icon]]:text-wuko-danger-fg",
          info: "[&_[data-icon]]:text-wuko-accent",
          actionButton: "!bg-wuko-accent !text-wuko-on-accent",
          cancelButton: "!bg-wuko-border !text-wuko-heading",
          ...toastOptions?.classNames,
        },
      }}
      {...props}
    />
  );
}
Toaster.displayName = "Toaster";

export { toast };
