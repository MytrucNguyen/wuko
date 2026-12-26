"use client";

import * as React from "react";
import { Check, ChevronDown, ChevronUp, Code2, Copy } from "lucide-react";
import { twMerge } from "tailwind-merge";

// twMerge lets a className passed by the consumer win over a conflicting
// default (p-2 beats the built-in p-5) instead of depending on CSS order.
function cn(...classes: Array<string | false | null | undefined>): string {
  return twMerge(classes.filter(Boolean).join(" "));
}

const COPY_RESET_MS = 1500;
const COLLAPSE_THRESHOLD_LINES = 12;

export interface CodeBlockProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  /** The source text. Shown as plain text, and what the copy button copies. */
  code: string;
  /** Header label: a filename or a language name. */
  label?: string;
  /**
   * Pre-highlighted HTML from your own highlighter (Shiki, Prism, ...),
   * rendered instead of the plain text. It is injected as HTML, so only pass
   * markup you generated yourself, never user input.
   */
  highlightedHtml?: string;
  /** Collapse long blocks behind an expand button. Default: over 12 lines. */
  collapsible?: boolean;
  defaultExpanded?: boolean;
}

// A code surface with a header, a copy button and optional collapse. It does
// not ship a syntax highlighter: plain text by default, or bring your own
// highlighted markup via highlightedHtml.
export const CodeBlock = React.forwardRef<HTMLDivElement, CodeBlockProps>(
  (
    {
      code,
      label = "code",
      highlightedHtml,
      collapsible,
      defaultExpanded,
      className,
      ...props
    },
    ref,
  ) => {
    const canCollapse =
      collapsible ?? code.split("\n").length > COLLAPSE_THRESHOLD_LINES;
    const [expanded, setExpanded] = React.useState(
      defaultExpanded ?? !canCollapse,
    );
    const [copied, setCopied] = React.useState(false);
    const copyTimeout = React.useRef<ReturnType<typeof setTimeout> | null>(
      null,
    );

    React.useEffect(() => {
      return () => {
        if (copyTimeout.current !== null) clearTimeout(copyTimeout.current);
      };
    }, []);

    async function handleCopy() {
      try {
        await navigator.clipboard.writeText(code);
        setCopied(true);
        if (copyTimeout.current !== null) clearTimeout(copyTimeout.current);
        copyTimeout.current = setTimeout(() => setCopied(false), COPY_RESET_MS);
      } catch {
        // Clipboard unavailable (insecure context, denied permission).
        // No-op: the text is still selectable by hand.
      }
    }

    const iconButton =
      "inline-flex size-6 items-center justify-center rounded text-wuko-text-muted transition-colors hover:bg-wuko-border/60 hover:text-wuko-heading focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wuko-accent";
    const isCollapsed = canCollapse && !expanded;

    return (
      <div
        ref={ref}
        className={cn(
          "overflow-hidden rounded-lg border border-wuko-border bg-wuko-card/40",
          className,
        )}
        {...props}
      >
        <div className="flex min-h-9 items-center justify-between gap-3 border-b border-wuko-border/70 bg-wuko-card/60 px-3.5 py-2">
          <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-wider text-wuko-text-muted">
            <Code2 aria-hidden="true" className="size-3.5" />
            <span>{label}</span>
          </div>
          <div className="flex items-center gap-1">
            {canCollapse && (
              <button
                type="button"
                onClick={() => setExpanded((value) => !value)}
                aria-expanded={expanded}
                aria-label={expanded ? "Collapse code" : "Expand code"}
                className={iconButton}
              >
                {expanded ? (
                  <ChevronUp aria-hidden="true" className="size-3.5" />
                ) : (
                  <ChevronDown aria-hidden="true" className="size-3.5" />
                )}
              </button>
            )}
            <button
              type="button"
              onClick={handleCopy}
              aria-label={copied ? "Copied" : "Copy code"}
              className={iconButton}
            >
              {copied ? (
                <Check
                  aria-hidden="true"
                  className="size-3.5 text-wuko-accent"
                />
              ) : (
                <Copy aria-hidden="true" className="size-3.5" />
              )}
            </button>
          </div>
        </div>
        <div
          className={cn(
            "relative",
            isCollapsed && "max-h-52 overflow-hidden",
          )}
        >
          {highlightedHtml ? (
            <div
              className="overflow-x-auto p-4 font-mono text-[12.5px] leading-relaxed"
              dangerouslySetInnerHTML={{ __html: highlightedHtml }}
            />
          ) : (
            <pre className="overflow-x-auto p-4 font-mono text-[12.5px] leading-relaxed text-wuko-heading">
              <code>{code}</code>
            </pre>
          )}
          {isCollapsed && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-linear-to-t from-wuko-card/60 to-transparent"
            />
          )}
        </div>
      </div>
    );
  },
);
CodeBlock.displayName = "CodeBlock";
