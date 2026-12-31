"use client";

import * as React from "react";
import * as SwitchPrimitive from "@radix-ui/react-switch";
import { twMerge } from "tailwind-merge";

// twMerge lets a className passed by the consumer win over a conflicting
// default (p-2 beats the built-in p-5) instead of depending on CSS order.
function cn(...classes: Array<string | false | null | undefined>): string {
  return twMerge(classes.filter(Boolean).join(" "));
}

export type ToggleSize = "sm" | "md";

export interface ToggleProps
  extends Omit<
    React.ComponentPropsWithoutRef<typeof SwitchPrimitive.Root>,
    "checked" | "onChange" | "onCheckedChange" | "disabled" | "defaultChecked"
  > {
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
  size?: ToggleSize;
  label?: string;
}

const sizeClasses: Record<
  ToggleSize,
  { track: string; thumb: string; thumbOn: string }
> = {
  sm: {
    track: "h-4 w-8",
    thumb: "h-3 w-3",
    thumbOn: "data-[state=checked]:translate-x-4",
  },
  md: {
    track: "h-5 w-10",
    thumb: "h-4 w-4",
    thumbOn: "data-[state=checked]:translate-x-5",
  },
};

export const Toggle = React.forwardRef<HTMLButtonElement, ToggleProps>(
  (
    { checked, onChange, disabled, size = "md", label, className, ...rest },
    ref
  ) => {
    const { track, thumb, thumbOn } = sizeClasses[size];
    return (
      <label
        className={cn(
          "inline-flex items-center gap-2.5",
          disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer",
          className
        )}
      >
        <SwitchPrimitive.Root
          ref={ref}
          checked={checked}
          onCheckedChange={onChange}
          disabled={disabled}
          className={cn(
            "relative shrink-0 rounded-full transition-colors",
            "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wuko-accent",
            "data-[state=checked]:bg-wuko-accent data-[state=unchecked]:bg-wuko-text-muted/70 [[data-theme=light]_&]:data-[state=unchecked]:bg-wuko-text-muted",
            "enabled:hover:data-[state=checked]:bg-wuko-accent-hover enabled:hover:data-[state=unchecked]:bg-wuko-text-muted [[data-theme=light]_&]:enabled:hover:data-[state=unchecked]:bg-wuko-text",
            // Forced colors drops backgrounds: outline the track, fill it when on.
            "forced-colors:outline-1 forced-colors:outline-[ButtonText] forced-colors:data-[state=checked]:bg-[Highlight]",
            track
          )}
          {...rest}
        >
          <SwitchPrimitive.Thumb
            className={cn(
              "absolute left-0.5 top-0.5 block rounded-full bg-wuko-heading shadow [[data-theme=light]_&]:bg-wuko-card data-[state=checked]:bg-wuko-on-accent [[data-theme=light]_&]:data-[state=checked]:bg-wuko-on-accent transition-transform motion-reduce:transition-none forced-colors:bg-[ButtonText] forced-colors:data-[state=checked]:bg-[HighlightText]",
              thumb,
              thumbOn
            )}
          />
        </SwitchPrimitive.Root>
        {label && <span className="text-sm text-wuko-text">{label}</span>}
      </label>
    );
  }
);
Toggle.displayName = "Toggle";
