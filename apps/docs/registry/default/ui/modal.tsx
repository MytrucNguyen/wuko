"use client";

import * as React from "react";

import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export interface ModalProps {
  open: boolean;
  onClose?: () => void;
  title: string;
  description?: string;
  footer?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}

// Modal is the convenience wrapper: one prop per slot, controlled via
// open/onClose. It is built on the Dialog primitives, so it inherits their
// viewport handling (1rem gutter on small screens, scrolling body with a
// pinned header and footer). For a trigger, a custom header, or a dialog
// without a title bar, compose Dialog directly.
export const Modal: React.FC<ModalProps> = ({
  open,
  onClose,
  title,
  description,
  footer,
  children,
  className,
}) => {
  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) onClose?.();
      }}
    >
      <DialogContent
        {...(description ? {} : { "aria-describedby": undefined })}
        className={className}
      >
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
        </DialogHeader>
        {(description || children) && (
          <DialogBody>
            {description && (
              <DialogDescription className={children ? "mb-3" : undefined}>
                {description}
              </DialogDescription>
            )}
            {children}
          </DialogBody>
        )}
        {footer && <DialogFooter>{footer}</DialogFooter>}
      </DialogContent>
    </Dialog>
  );
};
Modal.displayName = "Modal";
