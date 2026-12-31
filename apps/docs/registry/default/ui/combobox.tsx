"use client";

import * as React from "react";
import { Check, ChevronsUpDown } from "lucide-react";

import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { twMerge } from "tailwind-merge";

// twMerge lets a className passed by the consumer win over a conflicting
// default (p-2 beats the built-in p-5) instead of depending on CSS order.
function cn(...classes: Array<string | false | null | undefined>): string {
  return twMerge(classes.filter(Boolean).join(" "));
}

export interface ComboboxOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface ComboboxProps
  extends Omit<
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    "value" | "onChange" | "children"
  > {
  options: ComboboxOption[];
  value?: string;
  onValueChange?: (value: string) => void;
  placeholder?: string;
  searchPlaceholder?: string;
  emptyText?: string;
  /** Selecting the current value again clears it. Default true. */
  clearable?: boolean;
}

// A searchable Select: a trigger styled like SelectTrigger that opens a
// Popover holding a filterable Command list. Controlled via
// value / onValueChange. Extra props (id, aria-invalid, aria-describedby)
// land on the trigger button, so it drops into a FieldControl.
export const Combobox = React.forwardRef<HTMLButtonElement, ComboboxProps>(
  (
    {
      options,
      value,
      onValueChange,
      placeholder = "Select...",
      searchPlaceholder = "Search...",
      emptyText = "No results.",
      clearable = true,
      className,
      disabled,
      ...props
    },
    ref,
  ) => {
    const [open, setOpen] = React.useState(false);
    const selected = options.find((option) => option.value === value);

    return (
      <Popover open={open} onOpenChange={setOpen}>
        {/* Spread, not a literal asChild attribute: the shadcn CLI install
            transform strips literal asChild attributes. */}
        <PopoverTrigger {...{ asChild: true }}>
          <button
            ref={ref}
            type="button"
            // aria-controls is added at runtime by PopoverTrigger, which the
            // static lint rule cannot see.
            // eslint-disable-next-line jsx-a11y/role-has-required-aria-props
            role="combobox"
            aria-expanded={open}
            disabled={disabled}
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
              className={cn(
                "truncate",
                !selected && "text-wuko-text-muted",
              )}
            >
              {selected ? selected.label : placeholder}
            </span>
            <ChevronsUpDown
              aria-hidden="true"
              className="size-4 shrink-0 opacity-50"
            />
          </button>
        </PopoverTrigger>
        <PopoverContent
          align="start"
          className="w-(--radix-popover-trigger-width) min-w-48 p-0"
        >
          <Command>
            <CommandInput placeholder={searchPlaceholder} />
            <CommandList>
              <CommandEmpty>{emptyText}</CommandEmpty>
              <CommandGroup>
                {options.map((option) => (
                  <CommandItem
                    key={option.value}
                    value={option.label}
                    disabled={option.disabled}
                    onSelect={() => {
                      const next =
                        clearable && option.value === value ? "" : option.value;
                      onValueChange?.(next);
                      setOpen(false);
                    }}
                  >
                    <Check
                      aria-hidden="true"
                      className={cn(
                        "size-4",
                        option.value === value ? "opacity-100" : "opacity-0",
                      )}
                    />
                    {option.label}
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
    );
  },
);
Combobox.displayName = "Combobox";
