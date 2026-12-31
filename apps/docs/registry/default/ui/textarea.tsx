import * as React from "react";
import { twMerge } from "tailwind-merge";

// twMerge lets a className passed by the consumer win over a conflicting
// default (p-2 beats the built-in p-5) instead of depending on CSS order.
function cn(...classes: Array<string | false | null | undefined>): string {
  return twMerge(classes.filter(Boolean).join(" "));
}

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  hint?: string;
  error?: string;
}

// Mirrors Input: same label / hint / error wiring and the same focus and
// invalid treatment, so the two line up in one form. className lands on the
// wrapper, as it does on Input; everything else goes to the <textarea>.
export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      label,
      hint,
      error,
      className,
      id,
      rows = 4,
      "aria-describedby": ariaDescribedBy,
      ...props
    },
    ref,
  ) => {
    const reactId = React.useId();
    const textareaId = id ?? `wuko-textarea-${reactId}`;
    const messageId = hint || error ? `${textareaId}-msg` : undefined;
    const describedBy =
      [ariaDescribedBy, messageId].filter(Boolean).join(" ") || undefined;

    return (
      <div className={cn("w-full", className)}>
        {label && (
          <label
            htmlFor={textareaId}
            className="mb-1.5 block text-[13px] font-medium text-wuko-heading"
          >
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          id={textareaId}
          rows={rows}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={cn(
            "block min-h-20 w-full rounded-md bg-wuko-card px-3 py-2 text-sm text-wuko-heading placeholder:text-wuko-text-muted",
            "border border-wuko-text-muted outline-none transition-colors enabled:hover:border-wuko-heading",
            "focus-visible:border-wuko-accent focus-visible:ring-2 forced-colors:focus-visible:outline-2 forced-colors:focus-visible:outline-solid forced-colors:focus-visible:outline-[Highlight] focus-visible:ring-wuko-accent/30",
            "disabled:cursor-not-allowed disabled:opacity-50",
            "aria-invalid:border-wuko-danger-fg",
            "aria-invalid:focus-visible:border-wuko-danger-fg aria-invalid:focus-visible:ring-wuko-danger-fg/30",
          )}
          {...props}
        />
        {(hint || error) && (
          <p
            id={messageId}
            className={cn(
              "mt-1.5 text-[12px]",
              error ? "text-wuko-danger-fg" : "text-wuko-text-muted",
            )}
          >
            {error || hint}
          </p>
        )}
      </div>
    );
  },
);
Textarea.displayName = "Textarea";
