"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { DayPicker } from "react-day-picker";
import { twMerge } from "tailwind-merge";

// twMerge lets a className passed by the consumer win over a conflicting
// default (p-2 beats the built-in p-5) instead of depending on CSS order.
function cn(...classes: Array<string | false | null | undefined>): string {
  return twMerge(classes.filter(Boolean).join(" "));
}

export type CalendarProps = React.ComponentProps<typeof DayPicker>;

const navButton =
  "inline-flex size-8 items-center justify-center rounded-md text-wuko-text transition-colors hover:bg-wuko-border/40 hover:text-wuko-heading disabled:pointer-events-none disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wuko-accent";

// A month grid built on react-day-picker, styled with Wuko tokens. It takes
// every DayPicker prop: mode ("single" | "multiple" | "range"), selected,
// onSelect, disabled, startMonth, endMonth, and so on. Arrow keys move by
// day, Page Up / Page Down by month.
export function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  ...props
}: CalendarProps) {
  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn("w-fit p-3 text-wuko-text", className)}
      classNames={{
        months: "relative flex flex-col gap-4 sm:flex-row",
        month: "flex flex-col gap-3",
        month_caption: "flex h-8 items-center justify-center",
        caption_label: "text-sm font-semibold text-wuko-heading",
        nav: "absolute inset-x-0 top-0 flex items-center justify-between",
        button_previous: navButton,
        button_next: navButton,
        month_grid: "border-collapse",
        weekdays: "flex",
        weekday:
          "flex size-9 items-center justify-center text-[11px] font-medium uppercase text-wuko-text-muted",
        week: "mt-1 flex",
        day: "size-9 p-0 text-center text-sm",
        day_button:
          "inline-flex size-9 items-center justify-center rounded-md transition-colors hover:bg-wuko-border/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wuko-accent",
        today: "[&>button]:font-bold [&>button]:text-wuko-accent",
        selected:
          "[&>button]:bg-wuko-accent [&>button]:text-wuko-on-accent [&>button]:hover:bg-wuko-accent-hover forced-colors:[&>button]:outline-2 forced-colors:[&>button]:-outline-offset-2 forced-colors:[&>button]:outline-[Highlight]",
        range_middle:
          "[&>button]:rounded-none [&>button]:bg-wuko-accent/15 [&>button]:text-wuko-heading [&>button]:hover:bg-wuko-accent/25 forced-colors:[&>button]:outline-1 forced-colors:[&>button]:-outline-offset-1 forced-colors:[&>button]:outline-[Highlight]",
        range_start: "[&>button]:rounded-r-none",
        range_end: "[&>button]:rounded-l-none",
        outside: "text-wuko-text-muted",
        disabled: "text-wuko-text-muted opacity-40 [&>button]:pointer-events-none",
        hidden: "invisible",
        ...classNames,
      }}
      labels={{
        // Start each day's name with the number that is visible in the cell
        // (WCAG 2.5.3, Label in Name), then the full date and its state.
        labelDayButton: (date, modifiers) =>
          [
            date.getDate(),
            date.toLocaleDateString(undefined, {
              weekday: "long",
              month: "long",
              year: "numeric",
            }),
            modifiers.today ? "today" : "",
            modifiers.selected ? "selected" : "",
          ]
            .filter(Boolean)
            .join(", "),
        ...props.labels,
      }}
      components={{
        Chevron: ({ orientation, className: iconClassName }) =>
          orientation === "left" ? (
            <ChevronLeft aria-hidden="true" className={cn("size-4", iconClassName)} />
          ) : (
            <ChevronRight aria-hidden="true" className={cn("size-4", iconClassName)} />
          ),
      }}
      {...props}
    />
  );
}
Calendar.displayName = "Calendar";
