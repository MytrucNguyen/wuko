"use client";

import * as React from "react";
import { CalendarDays } from "lucide-react";
import type { DateRange } from "react-day-picker";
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

export type { DateRange };

const NARROW_SCREEN = "(max-width: 639px)";

// True below Tailwind's sm breakpoint. Two months side by side do not fit a
// phone, and stacked they are taller than the screen, so show one there.
function useIsNarrowScreen(): boolean {
  return React.useSyncExternalStore(
    (onChange) => {
      const query = window.matchMedia(NARROW_SCREEN);
      query.addEventListener("change", onChange);
      return () => query.removeEventListener("change", onChange);
    },
    () => window.matchMedia(NARROW_SCREEN).matches,
    () => false,
  );
}

export interface DateRangePickerProps
  extends Omit<
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    "value" | "onChange" | "children"
  > {
  /** The selected range. Either end may be undefined while picking. */
  value?: DateRange;
  onValueChange?: (range: DateRange | undefined) => void;
  placeholder?: string;
  /** Formats each end of the range for the trigger. Defaults to the user's locale. */
  formatDate?: (date: Date) => string;
  /** Earliest and latest selectable days. */
  min?: Date;
  max?: Date;
  /** Months shown side by side. Small screens always show one. */
  numberOfMonths?: number;
}

const defaultFormat = (date: Date) =>
  date.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

// A start-and-end date field: a trigger styled like an input that opens a
// two-month Calendar in a Popover. Controlled via value / onValueChange.
// The popover stays open until both ends are chosen. Extra props (id,
// aria-invalid, aria-describedby) land on the trigger, so it drops into a
// FieldControl. For a single date, use DatePicker.
export const DateRangePicker = React.forwardRef<
  HTMLButtonElement,
  DateRangePickerProps
>(
  (
    {
      value,
      onValueChange,
      placeholder = "Pick a date range",
      formatDate = defaultFormat,
      min,
      max,
      numberOfMonths = 2,
      disabled,
      className,
      "aria-label": ariaLabel,
      ...props
    },
    ref,
  ) => {
    const [open, setOpen] = React.useState(false);
    const isNarrow = useIsNarrowScreen();
    // After the first click react-day-picker reports from === to. Show that
    // as a single day rather than "10 Dec to 10 Dec".
    const isSingleDay =
      value?.from && value.to && value.from.getTime() === value.to.getTime();
    const text = value?.from
      ? value.to && !isSingleDay
        ? `${formatDate(value.from)} to ${formatDate(value.to)}`
        : formatDate(value.from)
      : placeholder;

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
            <span
              className={cn("truncate", !value?.from && "text-wuko-text-muted")}
            >
              {text}
            </span>
            <CalendarDays
              aria-hidden="true"
              className="size-4 shrink-0 text-wuko-text-muted"
            />
          </button>
        </PopoverTrigger>
        <PopoverContent
          align="start"
          className="max-h-(--radix-popover-content-available-height) w-auto overflow-y-auto p-0"
        >
          <Calendar
            mode="range"
            selected={value}
            defaultMonth={value?.from}
            numberOfMonths={isNarrow ? 1 : numberOfMonths}
            startMonth={min}
            endMonth={max}
            disabled={[
              ...(min ? [{ before: min }] : []),
              ...(max ? [{ after: max }] : []),
            ]}
            onSelect={(range) => {
              onValueChange?.(range);
              // Close once the range is complete and spans more than the
              // first click (react-day-picker sets from === to on click one).
              if (
                range?.from &&
                range.to &&
                range.from.getTime() !== range.to.getTime()
              ) {
                setOpen(false);
              }
            }}
            autoFocus
          />
        </PopoverContent>
      </Popover>
    );
  },
);
DateRangePicker.displayName = "DateRangePicker";
