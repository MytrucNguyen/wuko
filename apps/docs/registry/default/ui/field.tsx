"use client";

import * as React from "react";
import * as LabelPrimitive from "@radix-ui/react-label";
import { Slot } from "@radix-ui/react-slot";
import { twMerge } from "tailwind-merge";

// twMerge lets a className passed by the consumer win over a conflicting
// default (p-2 beats the built-in p-5) instead of depending on CSS order.
function cn(...classes: Array<string | false | null | undefined>): string {
  return twMerge(classes.filter(Boolean).join(" "));
}

// Standalone label. Use it directly next to a Checkbox or RadioGroupItem;
// inside a Field, use FieldLabel, which wires htmlFor for you.
export const Label = React.forwardRef<
  React.ElementRef<typeof LabelPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof LabelPrimitive.Root>
>(({ className, ...props }, ref) => (
  <LabelPrimitive.Root
    ref={ref}
    className={cn(
      "text-[13px] font-medium text-wuko-heading",
      "peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
      className,
    )}
    {...props}
  />
));
Label.displayName = "Label";

interface FieldContextValue {
  id: string;
  hintId: string;
  errorId: string;
  invalid: boolean;
  hasHint: boolean;
  hasError: boolean;
  setHasHint: (value: boolean) => void;
  setHasError: (value: boolean) => void;
}

const FieldContext = React.createContext<FieldContextValue | null>(null);

function useFieldContext(part: string): FieldContextValue {
  const ctx = React.useContext(FieldContext);
  if (!ctx) {
    throw new Error(`<${part}> must be rendered inside <Field>.`);
  }
  return ctx;
}

export interface FieldProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Marks the control invalid (aria-invalid) and shows FieldError. */
  invalid?: boolean;
  /** Override the generated control id. */
  id?: string;
}

// Field gives any control the label / hint / error wiring that Input has
// built in. It owns the ids; FieldLabel, FieldControl, FieldHint and
// FieldError read them from context, so nothing is wired by hand.
export const Field = React.forwardRef<HTMLDivElement, FieldProps>(
  ({ invalid = false, id, className, ...props }, ref) => {
    const reactId = React.useId();
    const controlId = id ?? `wuko-field-${reactId}`;
    const [hasHint, setHasHint] = React.useState(false);
    const [hasError, setHasError] = React.useState(false);
    const value = React.useMemo<FieldContextValue>(
      () => ({
        id: controlId,
        hintId: `${controlId}-hint`,
        errorId: `${controlId}-error`,
        invalid,
        hasHint,
        hasError,
        setHasHint,
        setHasError,
      }),
      [controlId, invalid, hasHint, hasError],
    );
    return (
      <FieldContext.Provider value={value}>
        <div
          ref={ref}
          data-invalid={invalid || undefined}
          className={cn("flex w-full flex-col gap-1.5", className)}
          {...props}
        />
      </FieldContext.Provider>
    );
  },
);
Field.displayName = "Field";

export const FieldLabel = React.forwardRef<
  React.ElementRef<typeof Label>,
  React.ComponentPropsWithoutRef<typeof Label>
>(({ htmlFor, ...props }, ref) => {
  const ctx = useFieldContext("FieldLabel");
  return <Label ref={ref} htmlFor={htmlFor ?? ctx.id} {...props} />;
});
FieldLabel.displayName = "FieldLabel";

export interface FieldControlProps {
  /** A single element: the control that should receive the id and aria wiring. */
  children: React.ReactNode;
}

// Wrap the focusable element: an <input>, a SelectTrigger, a Checkbox, a
// Toggle. Renders no DOM of its own; it merges id, aria-describedby and
// aria-invalid onto its child.
export function FieldControl({ children }: FieldControlProps) {
  const ctx = useFieldContext("FieldControl");
  const describedBy =
    [ctx.hasHint && ctx.hintId, ctx.invalid && ctx.hasError && ctx.errorId]
      .filter(Boolean)
      .join(" ") || undefined;
  return (
    <Slot
      id={ctx.id}
      aria-describedby={describedBy}
      aria-invalid={ctx.invalid || undefined}
    >
      {children}
    </Slot>
  );
}
FieldControl.displayName = "FieldControl";

export const FieldHint = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => {
  const { hintId, setHasHint } = useFieldContext("FieldHint");
  React.useEffect(() => {
    setHasHint(true);
    return () => setHasHint(false);
  }, [setHasHint]);
  return (
    <p
      ref={ref}
      id={hintId}
      className={cn("text-[12px] text-wuko-text-muted", className)}
      {...props}
    />
  );
});
FieldHint.displayName = "FieldHint";

// Renders only while the Field is invalid, so it can stay in the tree.
export const FieldError = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, children, ...props }, ref) => {
  const { errorId, invalid, setHasError } = useFieldContext("FieldError");
  const show = invalid && Boolean(children);
  React.useEffect(() => {
    setHasError(show);
    return () => setHasError(false);
  }, [show, setHasError]);
  if (!show) return null;
  return (
    <p
      ref={ref}
      id={errorId}
      className={cn("text-[12px] text-wuko-danger-fg", className)}
      {...props}
    >
      {children}
    </p>
  );
});
FieldError.displayName = "FieldError";
