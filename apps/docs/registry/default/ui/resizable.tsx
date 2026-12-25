"use client";

import * as React from "react";
import { GripVertical } from "lucide-react";
import { Group, Panel, Separator } from "react-resizable-panels";
import { twMerge } from "tailwind-merge";

// twMerge lets a className passed by the consumer win over a conflicting
// default (p-2 beats the built-in p-5) instead of depending on CSS order.
function cn(...classes: Array<string | false | null | undefined>): string {
  return twMerge(classes.filter(Boolean).join(" "));
}

// Panels the user can resize by dragging the handle between them, built on
// react-resizable-panels. The handle is focusable: arrow keys resize, and
// Home / End collapse or expand. Give the group a height.
export function ResizablePanelGroup({
  className,
  ...props
}: React.ComponentProps<typeof Group>) {
  // The library sizes its group with inline styles (100% of the parent), so
  // the frame, and any height or width you pass, go on this wrapper.
  return (
    <div
      className={cn(
        "size-full overflow-hidden rounded-lg border border-wuko-border",
        className,
      )}
    >
      <Group {...props} />
    </div>
  );
}
ResizablePanelGroup.displayName = "ResizablePanelGroup";

export const ResizablePanel = Panel;

export interface ResizableHandleProps
  extends React.ComponentProps<typeof Separator> {
  /** Show a grip so the handle is easier to see and grab. */
  withHandle?: boolean;
}

export function ResizableHandle({
  withHandle = false,
  className,
  ...props
}: ResizableHandleProps) {
  return (
    <Separator
      className={cn(
        "relative flex shrink-0 items-center justify-center bg-wuko-border transition-colors hover:bg-wuko-accent",
        "aria-[orientation=vertical]:w-px aria-[orientation=horizontal]:h-px",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wuko-accent",
        className,
      )}
      {...props}
    >
      {withHandle && (
        <div className="z-10 flex h-5 w-3.5 items-center justify-center rounded-sm border border-wuko-border bg-wuko-card text-wuko-text-muted">
          <GripVertical aria-hidden="true" className="size-3" />
        </div>
      )}
    </Separator>
  );
}
ResizableHandle.displayName = "ResizableHandle";
