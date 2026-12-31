"use client";

import * as React from "react";
import { OTPInput, OTPInputContext } from "input-otp";
import { twMerge } from "tailwind-merge";

// twMerge lets a className passed by the consumer win over a conflicting
// default (p-2 beats the built-in p-5) instead of depending on CSS order.
function cn(...classes: Array<string | false | null | undefined>): string {
  return twMerge(classes.filter(Boolean).join(" "));
}

// A one-time-code field built on input-otp. It is a single real input
// underneath, so paste, autofill from SMS and screen readers all work;
// the slots are only the visual. Give it a name with aria-label or a label.
export const InputOTP = React.forwardRef<
  React.ElementRef<typeof OTPInput>,
  React.ComponentPropsWithoutRef<typeof OTPInput>
>(({ className, containerClassName, ...props }, ref) => (
  <OTPInput
    ref={ref}
    containerClassName={cn(
      "flex items-center gap-2 has-[:disabled]:opacity-50",
      containerClassName,
    )}
    className={cn("disabled:cursor-not-allowed", className)}
    {...props}
  />
));
InputOTP.displayName = "InputOTP";

export const InputOTPGroup = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<"div">
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "flex items-center",
      className,
    )}
    {...props}
  />
));
InputOTPGroup.displayName = "InputOTPGroup";

export interface InputOTPSlotProps
  extends React.ComponentPropsWithoutRef<"div"> {
  /** Position of this slot in the code, starting at 0. */
  index: number;
}

export const InputOTPSlot = React.forwardRef<HTMLDivElement, InputOTPSlotProps>(
  ({ index, className, ...props }, ref) => {
    const context = React.useContext(OTPInputContext);
    const slot = context.slots[index];
    return (
      <div
        ref={ref}
        className={cn(
          "relative -ml-px flex size-10 items-center justify-center border border-wuko-text-muted bg-wuko-card text-sm font-medium text-wuko-heading transition-colors first:ml-0 first:rounded-l-md last:rounded-r-md",
          slot?.isActive && "z-10 border-wuko-accent ring-2 ring-wuko-accent/30 forced-colors:outline-2 forced-colors:outline-[Highlight]",
          className,
        )}
        {...props}
      >
        {slot?.char}
        {slot?.hasFakeCaret && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div className="h-4 w-px animate-pulse motion-reduce:animate-none bg-wuko-heading" />
          </div>
        )}
      </div>
    );
  },
);
InputOTPSlot.displayName = "InputOTPSlot";

export function InputOTPSeparator({
  className,
  ...props
}: React.ComponentPropsWithoutRef<"div">) {
  return (
    <div
      aria-hidden="true"
      className={cn("px-1 text-wuko-text-muted", className)}
      {...props}
    >
      –
    </div>
  );
}
InputOTPSeparator.displayName = "InputOTPSeparator";
