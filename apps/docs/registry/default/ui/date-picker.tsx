"use client";

import * as React from "react";
import { CalendarDays } from "lucide-react";
import { twMerge } from "tailwind-merge";

import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

// twMerge lets a className passed by the consumer win over a conflicting
// default (p-2 beats the built-in p-5) instead of depending on CSS order.
function cn(...classes: Array<string | false | null | undefined>): string {
  return twMerge(classes.filter(Boolean).join(" "));
}

export interface DatePickerProps
  extends Omit<
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    "value" | "onChange" | "children"
  > {
  value?: Date;
  onValueChange?: (date: Date | undefined) => void;
  placeholder?: string;
  /** Formats the selected date for the trigger. Defaults to the user's locale. */
  formatDate?: (date: Date) => string;
  /** Earliest and latest selectable days. */
  min?: Date;
  max?: Date;
}

const defaultFormat = (date: Date) =>
  date.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

// A single-date picker: a trigger styled like an input that opens a
// Calendar in a Popover. Controlled via value / onValueChange. Extra props
// (id, aria-invalid, aria-describedby) land on the trigger, so it drops into
// a FieldControl. For a date range or an always-visible grid, use Calendar.
export const DatePicker = React.forwardRef<HTMLButtonElement, DatePickerProps>(
  (
    {
      value,
      onValueChange,
      placeholder = "Pick a date",
      formatDate = defaultFormat,
      min,
      max,
      disabled,
      className,
      "aria-label": ariaLabel,
      ...props
    },
    ref,
  ) => {
    const [open, setOpen] = React.useState(false);
    const text = value ? formatDate(value) : placeholder;
    return (
      <Popover open={open} onOpenChange={setOpen}>
        {/* Spread, not a literal asChild attribute: the shadcn CLI install
            transform strips literal asChild attributes. */}
        <PopoverTrigger {...{ asChild: true }}>
          <button
            ref={ref}
            type="button"
            disabled={disabled}
            // The name carries the visible text too, so a screen reader
            // hears the current value and voice control can target what is
            // on screen (WCAG 2.5.3, Label in Name).
            aria-label={ariaLabel ? `${ariaLabel}, ${text}` : undefined}
            className={cn(
              "flex h-10 w-full items-center justify-between gap-2 rounded-md border border-wuko-text-muted bg-wuko-card px-3 text-sm text-wuko-heading outline-none transition-colors",
              "focus-visible:border-wuko-accent focus-visible:ring-2 forced-colors:focus-visible:outline-2 forced-colors:focus-visible:outline-solid forced-colors:focus-visible:outline-[Highlight] focus-visible:ring-wuko-accent/30",
              "disabled:cursor-not-allowed disabled:opacity-50",
              "aria-invalid:border-wuko-danger-fg aria-invalid:focus-visible:ring-wuko-danger-fg/30",
              className,
            )}
            {...props}
          >
            <span className={cn("truncate", !value && "text-wuko-text-muted")}>
              {text}
            </span>
            <CalendarDays
              aria-hidden="true"
              className="size-4 shrink-0 text-wuko-text-muted"
            />
          </button>
        </PopoverTrigger>
        <PopoverContent align="start" className="w-auto p-0">
          <Calendar
            mode="single"
            selected={value}
            defaultMonth={value}
            startMonth={min}
            endMonth={max}
            disabled={[
              ...(min ? [{ before: min }] : []),
              ...(max ? [{ after: max }] : []),
            ]}
            onSelect={(date) => {
              onValueChange?.(date);
              setOpen(false);
            }}
            autoFocus
          />
        </PopoverContent>
      </Popover>
    );
  },
);
DatePicker.displayName = "DatePicker";
